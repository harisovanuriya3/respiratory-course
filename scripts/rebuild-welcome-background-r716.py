import numpy as np
from scipy import ndimage as nd
from PIL import Image
from pathlib import Path
import subprocess,sys
W,H=576,1024
BG=np.array([242.,245.,243.],dtype=np.float32)
def matte(rgb,n):
    a=rgb.astype(np.float32)
    # Low-resolution segmentation; original high resolution is retained for composite.
    p=np.asarray(Image.fromarray(rgb).resize((W//2,H//2),Image.Resampling.BILINEAR)).astype(np.float32)
    r,g,b=p.transpose(2,0,1)
    if n in (1,2):
        excess=g-np.maximum(r,b)
        # Distinguish the green backing even when its brightness changes in shadow.
        mask=excess< (24 if n==1 else 39)
    else:
        intensity=(r+g+b)/3
        # The checkerboard is dark, near-neutral gray; the person is mostly lighter,
        # warm-toned or black. Segmentation restricted to the known portrait region.
        mask=((intensity<53)|(intensity>108)|(r-b>8)|(r-g>8))
        mask[:57,:]=False;mask[:, :65]=False;mask[:,220:]=False;mask[506:,:]=False
    # Keep the connected portrait only, rejecting any detached background artifacts.
    mask=nd.binary_closing(mask,iterations=2)
    labs,k=nd.label(mask)
    sizes=np.bincount(labs.ravel());sizes[0]=0
    if sizes.max()==0: raise RuntimeError('Empty person mask')
    mask=labs==sizes.argmax()
    holes=nd.binary_fill_holes(mask)&~mask
    hl,_=nd.label(holes); hs=np.bincount(hl.ravel()); hs[0]=1000000
    mask|=hs[hl]<100
    # Soft, consistent contour; no changes within the foreground.
    soft=nd.gaussian_filter(mask.astype(np.float32),.64)
    alpha=np.asarray(Image.fromarray(np.uint8(np.clip(soft*255,0,255))).resize((W,H),Image.Resampling.BILINEAR)).astype(np.float32)/255
    if n in (1,2):
        # Suppress chroma spill only at the silhouette, preserve all interior detail.
        excess=a[:,:,1]-np.maximum(a[:,:,0],a[:,:,2])
        lim=40 if n==1 else 58
        alpha*=np.clip((lim-excess)/18,0,1)
        edge=(alpha<.995)&(alpha>.005)
        a[:,:,1]=np.where(edge,np.minimum(a[:,:,1],np.maximum(a[:,:,0],a[:,:,2])+5),a[:,:,1])
    return np.clip(a*alpha[:,:,None]+BG*(1-alpha[:,:,None]),0,255).astype(np.uint8)
def samples():
    p=Path('assets/author-source-recordings')
    for n in (1,2,3):
        frames=[]
        for s in (.1,2,4,6,8,9.6):
            out=subprocess.check_output(['ffmpeg','-v','error','-ss',str(s),'-i',str(p/f'author-original-welcome-{n}-r712.mp4'),'-frames:v','1','-f','rawvideo','-pix_fmt','rgb24','-'])
            rgb=np.frombuffer(out,dtype=np.uint8).reshape(H,W,3)
            frame=Image.fromarray(matte(rgb,n))
            frame.resize((216,384)).save(f'/tmp/r716/sample-{n}-{s}.jpg',quality=92)
            frames.append(frame.resize((144,256)))
        im=Image.new('RGB',(144*6,256),'white')
        for j,f in enumerate(frames): im.paste(f,(j*144,0))
        im.save(f'/tmp/r716/preview-{n}.jpg',quality=95)
def run(n):
    src=f'assets/author-source-recordings/author-original-welcome-{n}-r712.mp4'
    aud=f'public/assets/lecturer/author-neutral-welcome-{n}-r712.mp4'
    dest=f'public/assets/lecturer/author-neutral-welcome-{n}-r716.mp4'
    # Frame rate / duration preserve previous high-quality edition's video + audio.
    dec=subprocess.Popen(['ffmpeg','-v','error','-threads','1','-i',src,'-t','9.96','-vf','fps=24','-f','rawvideo','-pix_fmt','rgb24','-'],stdout=subprocess.PIPE)
    enc=subprocess.Popen(['ffmpeg','-y','-v','error','-f','rawvideo','-pix_fmt','rgb24','-s',f'{W}x{H}','-r','24','-i','-','-i',aud,'-map','0:v','-map','1:a','-c:v','libx264','-preset','veryfast','-threads','2','-crf','22','-pix_fmt','yuv420p','-c:a','copy','-movflags','+faststart','-shortest',dest],stdin=subprocess.PIPE)
    count=0
    try:
        while True:
            buf=dec.stdout.read(W*H*3)
            if not buf:break
            if len(buf)!=W*H*3: raise RuntimeError('Partial video frame')
            rgb=np.frombuffer(buf,dtype=np.uint8).reshape(H,W,3)
            out=matte(rgb,n)
            enc.stdin.write(out.tobytes());count+=1
        enc.stdin.close()
        assert dec.wait()==0 and enc.wait()==0
    finally:
        if dec.poll() is None:dec.terminate()
        if enc.poll() is None:enc.terminate()
    print(n,count,dest,flush=True)
if __name__=='__main__':
    if sys.argv[1]=='sample':samples()
    else:run(int(sys.argv[1]))
