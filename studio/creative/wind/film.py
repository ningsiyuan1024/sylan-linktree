"""风的等高线 · 山谷航行 | Sylan 创意实验 | Blender 4.3 / Cycles
在 Blender 的 Scripting 工作区打开本文件，运行脚本，会在新场景中建立一段 8 秒的运镜。
数字键盘 0 切到相机视角。可在渲染属性里提高采样数，然后用“渲染动画”输出。
命令行例子
  blender -b --factory-startup --python film.py -- --still 96 --out ./test
  blender -b --factory-startup --python film.py -- --movie --out ./film
  blender -b --factory-startup --python film.py -- --frames --out ./frames
只需 Blender 自带的 Python。没有外链素材和声音。单位使用米。
"""
import bpy
from math import sin, cos, pi, floor, atan2
from mathutils import Vector
from random import Random
import sys, argparse
from pathlib import Path
from array import array

# 可试着把 CAMERA_TRAVEL 改成 0，查看没有横移的版本。
CAMERA_TRAVEL = 1.75
DISTANCES = [61, 46, 36, 28, 22, 7.55, 6.65]
FSTOP = 2.8
FPS = 24
DURATION = 8
N = FPS * DURATION
W, H = 1600, 900
FOCAL = 45
LAKE = -1.70
SAMPLES = 48

args = argparse.ArgumentParser()
args.add_argument("--out", default="//wind")
args.add_argument("--movie", action="store_true")
args.add_argument("--frames", action="store_true")
args.add_argument("--still", type=int, default=None)
args.add_argument("--width", type=int, default=1280)
args.add_argument("--samples", type=int, default=SAMPLES)
opts, _ = args.parse_known_args(sys.argv[sys.argv.index("--")+1:] if "--" in sys.argv else [])
scene = bpy.data.scenes.new("风的等高线 · 湖上的风")
if bpy.context.window:
    bpy.context.window.scene = scene
scene.render.engine = "CYCLES"
scene.cycles.device = "CPU"
scene.cycles.samples = opts.samples
scene.cycles.max_bounces = 0
scene.cycles.use_denoising = False
scene.cycles.use_adaptive_sampling = True
scene.cycles.adaptive_threshold = 0.015
scene.cycles.adaptive_min_samples = 4
scene.cycles.use_light_tree = False
scene.render.use_persistent_data = True
scene.render.resolution_x = opts.width
scene.render.resolution_y = round(opts.width*9/16)
scene.render.resolution_percentage = 100
scene.render.fps = FPS
scene.render.film_transparent = False
scene.render.use_file_extension = True
scene.view_settings.view_transform = 'Standard'
scene.frame_start, scene.frame_end = 1, N
world = bpy.data.worlds.new("纸色")
world.color = (0.78, 0.91, 0.79)
scene.world = world
rand = Random(673404)
TAU = 2*pi
scale = 36/FOCAL/W

# 以同一张构图纸为起点，沿相机的 Y 轴分别安排物体。
def place(x, depth, y):
    return ((x-W/2)*depth*scale, depth, (H/2-y)*depth*scale)

def color(h):
    def lin(n):
        q = n/255.0
        return q/12.92 if q < 0.04045 else ((q+0.055)/1.055)**2.4
    return tuple(lin(int(h[n:n+2],16)) for n in (0,2,4))

def lerp(a,b,t):
    return a+(b-a)*t

def clamp(n):
    return min(1.0,max(0.0,n))

def tint(a,b,t):
    t = clamp(t)
    return tuple(lerp(p,q,t) for p,q in zip(a,b))

def ramp(cols,t):
    value = clamp(t)*(len(cols)-1)
    lo = min(floor(value),len(cols)-2)
    return tint(cols[lo],cols[lo+1],value-lo)

# 顶点保留色彩。山体、线条、倒影均为真实几何，不依赖贴图。
paint = bpy.data.materials.new("绢印色")
paint.use_nodes = True
nodes,links = paint.node_tree.nodes,paint.node_tree.links
nodes.clear()
vert = nodes.new("ShaderNodeVertexColor")
vert.layer_name = "Pigment"
emit = nodes.new("ShaderNodeEmission")
out = nodes.new("ShaderNodeOutputMaterial")
links.new(vert.outputs["Color"],emit.inputs["Color"])
links.new(emit.outputs[0],out.inputs[0])
vert.location=(-320,0)
out.location=(240,0)

def add(name,data=None,parent=None):
    obj=bpy.data.objects.new(name,data)
    scene.collection.objects.link(obj)
    obj.parent=parent
    return obj

class Brush:
    def __init__(self):
        self.points=[]
        self.faces=[]
        self.colors=array('f')

    def point(self,v,c):
        idx=len(self.points)
        self.points.append(v)
        self.colors.extend((*c,1.0))
        return idx

    def patch(self,points,colors):
        self.faces.append(tuple(self.point(p,c) for p,c in zip(points,colors)))

    def flat(self,points,clr):
        self.patch(points,[clr]*len(points))

    def grid(self,rows):
        prev=None
        for row in rows:
            ids=[self.point(p,c) for p,c in row]
            if prev is not None:
                for i in range(len(ids)-1):
                    self.faces.append((prev[i],ids[i],ids[i+1],prev[i+1]))
            prev=ids

    def done(self,name,parent=None):
        mesh=bpy.data.meshes.new(name)
        mesh.from_pydata(self.points, [], self.faces)
        mesh.update()
        layer=mesh.color_attributes.new(name='Pigment',type='FLOAT_COLOR',domain='POINT')
        layer.data.foreach_set('color',self.colors)
        mesh.materials.append(paint)
        return add(name,mesh,parent)

def pose(obj,frame,loc=None,rot=None,size=None):
    for attr,v in [('location',loc),('rotation_euler',rot),('scale',size)]:
        if v is not None:
            setattr(obj,attr,v)
            obj.keyframe_insert(data_path=attr,frame=frame)

def animate(obj,eval_at,step=8):
    for frame in [*range(1,N,step),N]:
        u=(frame-1)/(N-1)
        pose(obj, frame,**eval_at(u))

def box(brush, x,y,z, w,d,h, c):
    points=[(x+u*w/2,y+v*d/2,z+t*h/2) for t in (-1,1) for u,v in [(-1,-1),(1,-1),(1,1),(-1,1)]]
    for ids in [[0,1,2,3],[4,5,6,7],[0,4,5,1],[1,5,6,2],[2,6,7,3],[3,7,4,0]]:
        brush.flat([points[i] for i in ids],c)

sky=Brush()
sky_colors=list(map(color,['71bfc1','faebc7','fff0cc']))
sun_glow=color('ffefb1')
def sky_point(x,y):
    c=ramp(sky_colors,y/625)
    halo=max(0,1-((x-1116)**2+(y-254)**2)**.5/600)
    return place(x,125,y),tint(c,sun_glow,halo*.5)
sky.grid([[sky_point(x,y) for x in range(-500,2101,32)] for y in range(-330,880,24)])
sky.done("天空 · 天青至米白")

# 远日位于群山背后
sun = Brush()
sun_colors=list(map(color,['ff472a','ff8450']))
sun.grid([[(place(1116+151*cos(i/128*TAU)*r,92,254+151*sin(i/128*TAU)*r),ramp(sun_colors,(1+sin(i/128*TAU)*r)/2)) for i in range(129)] for r in [.0001,.4,.8,1]])
sun.done("远日")
clouds=Brush()
for x,y,length,h in [(-160,157,551,4),(112,165,364,2),(862,286,480,2),(956,297,470,3),(1197,263,545,5),(1350,110,420,5),(1275,118,450,2),(605,241,423,4)]:
    clouds.flat([place(x+u*length,77,y+t*h) for u,t in [(0,0),(.4,-.2),(.73,-1),(1,0),(.44,.18)]],color('fff2d6'))
cl=clouds.done("云缕")
animate(cl,lambda u:dict(loc=((u-.5)*3.4,0,0)))

profiles=[
    [310,285,296,322,294,275,308,297,335,346,365,350,338,317,292,311,276],
    [383,329,356,331,309,348,335,348,382,369,402,394,390,376,361,343,347],
    [373,392,420,414,407,383,373,395,456,466,489,467,444,399,386,331,310],
    [387,369,311,342,417,441,465,502,513,534,511,490,472,450,475,485,422],
    [499,525,480,469,484,534,557,572,594,588,555,571,520,502,482,484,425],
    [427,410,493,531,559,638,657,782,842,936,975,993,1009,1024,1035,1056,1070],
    [1100,1050,1034,1011,1002,989,954,939,925,870,847,840,811,751,707,620,577]
]
hills = [['a9c4ba','f6ead1'],['76aba3','e9e7cb'],['3c9294','b1d6c3'],['08646c','89bbac'],['075565','539697'],['023844','0d6974'],['022530','074658']]
# 和浏览器版同种子、同采样函数，山脊的位置可以对应着看。
seed=9451
samples=[]
for _i in range(4096):
    seed=(1664525*seed+1013904223)&0xffffffff
    samples.append(seed/(2**32)-.5)

def noise(x):
    i=floor(x)
    f=x-i
    return lerp(samples[i&4095],samples[(i+1)&4095],f*f*(3-2*f))

def ridge(layer,x):
    u=x/100
    i=floor(u)
    t=u-i
    a,b,c,d=[profiles[layer][k if 0<=k<=16 else -k if k<0 else 32-k] for k in [i-1,i,i+1,i+2]]
    shape=b+.5*t*(c-a+t*(2*a-5*b+4*c-d+t*(3*(b-c)+d-a)))
    n=x*.013+310*layer
    crags=noise(n)*46+noise(n*2.3)*23+noise(n*5.8)*9+noise(n*14.6)*6
    return shape+crags*.65

def mountain(layer):
    depth=DISTANCES[layer]
    near=layer>4
    rows=[12,17,23,27,30,49,50][layer]
    max_depth=[250,280,310,324,340,646,528][layer]
    level=[.04,.07,.10,.16,.23,.33,.28][layer]
    cols=list(map(color,hills[layer]))
    light=color('e6ffdc')
    gap=10 if near else 12
    xs=list(range(-660 if near else -324,2260 if near else 1930,gap))
    ys=[ridge(layer,x) for x in xs]
    top=min(ys)
    bot=960 if near else min(700,max(ys)+65)
    smooth=ys[:]
    mesh=Brush()
    strips=[]
    for r in range(rows+1):
        f=r/rows
        dist=max_depth*(.45*f+.55*f*f)
        slide=dist*(.26+.15*sin(layer))*(-1 if layer==6 else 1)
        if r:
            blur=.32 if f<.37 else .18
            smooth=[a+(smooth[max(0,i-1)]+smooth[min(len(xs)-1,i+1)]-2*a)*blur for i,a in enumerate(smooth)]
        row=[]
        for i,(x,val) in enumerate(zip(xs,smooth)):
            sx=x+slide*cos((x-800)/1015)
            sy=val+dist+dist*.14*sin(x/150+2*f+layer)
            # 沿前坡下落，保留山谷的真实空间关系。
            d=depth*(1-.14*f)+(.09 if near else .31)*sin(x*.008+layer)
            shade=ramp(cols,(sy-top)/(bot-top))
            row.append((sx,d,sy,shade))
        strips.append(row)
    def build():
        for j,row in enumerate(strips):
            prev=strips[max(0,j-1)]
            half_width=(.78 if near else .64)
            if j==0:
                yield [(place(x,d,y),c) for x,d,y,c in row]
                continue
            for side in [-1,1]:
                points=[]
                for (x,d,y,c),(x0,d0,y0,_) in zip(row,prev):
                    w=half_width/max(2,y-y0)*side
                    points.append((place(x+w*(x-x0),d+w*(d-d0),y+w*(y-y0)),tint(c,light,level*(1-.5*j/rows))))
                # 平行细线以独立色带刻进山体，保留近处视差。
                if side<0:
                    yield [(p,c) for (p,_),(*_,c) in zip(points,row)]
                yield points
                if side>0:
                    yield [(p,c) for (p,_),(*_,c) in zip(points,row)]
        yield [(place(x,d-.25,1400),c) for x,d,y,c in strips[-1]]
    mesh.grid(build())
    mesh.done(["缥缈","云雾岭","青峦","青黛","岛屿","近岸 · 西","近岸 · 东"][layer])

for layer in range(7):
    mountain(layer)

# 湖面、日影与波光，保留水面的真实透视。
def water(x,y,raise_z=0.0):
    d=-LAKE/(y-450)/scale
    return ((x-800)*d*scale,d,LAKE+raise_z)
water_colors=list(map(color,['9fd7bf','57a89f','1d757b']))
lake=Brush()
lake.grid([[(water(x,y),ramp(water_colors,(y-619)/269)) for x in [-1780,3380]] for y in [619,654,714,753,818,875,890,1100,1420,2070]])
lake.done("湖面")
for k in range(9):
    flecks=Brush()
    for j in range(105):
        r=rand.random()
        y=621+302*r*r
        sunbeam=j>67
        x=1116+rand.uniform(-139,139)*(1-.62*r) if sunbeam else rand.uniform(-450,2050)
        w=rand.uniform(8,110)*(1-r*.5)
        ink=rand.choice(['ffefb1','ff9161','fffadc'] if sunbeam else ['237475','fffadc'])
        dy=rand.uniform(.6,3.4) if sunbeam else rand.uniform(.5,1.7)
        clr=tint(ramp(water_colors,(y-619)/269),color(ink),rand.uniform(.42,1.0) if sunbeam else rand.uniform(.08,.44))
        flecks.flat([water(x+u*w,y+v*dy,.001+k*.00065) for u,v in [(-.5,0),(-.38,-.5),(.45,-.46),(.5,0),(.38,.5),(-.48,.48)]],clr)
    ob=flecks.done("波光")
    animate(ob,lambda u:dict(loc=(.099*sin(u*TAU*2+2*k),.026*cos(u*TAU*2+k),0),size=(1+.024*sin(TAU*3*u+2*k),1,1)))

# 小船使用有曲率的双帆，船体沿航向移动，独立绕吃水线轻微摇摆。
base=add("船 · 航线")
deck=add("船 · 摇摆",parent=base)
hull=Brush()
ink=color('032c39')
rows=[]
for a in range(17):
    x=(a/16-.5)*.47
    beam=sin(pi*a/16)**.69*.058
    sheer=.055+(x/.235)**4*.016
    rows.append([((x*.68,0,-.032),ink),((x*.83,-beam*.71,.009),ink),((x,-beam,sheer),ink),((x,beam,sheer),color('8f532e')),((x*.83,beam*.71,.009),ink),((x*.68,0,-.032),ink)])
hull.grid(rows)
box(hull,0,0,.26,.008,.01,.492,ink)
hull.flat([(.003,0,.503),(.076,.015,.485),(.003,0,.465)],ink)
hull.done("船身与桅杆",deck)
for side,width,height,clr in [(-1,.207,.464,'fffadc'),(1,.178,.438,'f85029')]:
    sail=Brush()
    rows=[]
    for n in range(18):
        u=n/17
        spread=(1-u*.994)**.77
        row=[]
        for j in range(13):
            v=j/12
            x=side*(.012+width*v*spread)
            y=.029*sin(pi*v)*spread
            z=lerp(.078+v*.024,height,u)
            row.append(((x,y,z),tint(color(clr),ink,.08*sin(pi*v))))
        rows.append(row)
    sail.grid(rows)
    sail.done("主帆" if side==-1 else "前帆",deck)
trail=Brush()
for i in range(27):
    x=rand.uniform(-.14,.08);y=-i*.047
    w=rand.uniform(.03,.21)
    trail.flat([(x-w,y,.011),(x-w,y-.02,.011),(x+w,y-.02,.011),(x+w,y,.011)],tint(color('36938e'),color('032c39' if i<6 else 'd5f0ce'),.61-i*.021))
trail.done("船影",base)
animate(base,lambda u:dict(loc=(.27+.86*u,12.15+.18*u,LAKE)))
animate(deck,lambda u:dict(loc=(0,0,sin(TAU*u*3)*.008),rot=(.014*sin(TAU*u*2),.044*sin(TAU*u*2+.4),.14+.025*cos(TAU*u))))

# 燕群分两片翼，绕翼根上下翻动。
for j,(x,y,s) in enumerate([(575,176,.7),(618,154,1.05),(649,164,.65),(676,132,.74),(724,139,.59)]):
    bird=add("燕")
    animate(bird,lambda u:dict(loc=place(x-161+315*u,39+j*.8,y+8*sin(TAU*u+.7*j))))
    for side in [-1,1]:
        wing=Brush()
        wing.flat([(0,0,0),(.16*s*side,0,.062*s),(.329*s*side,.03,.098*s),(.153*s*side,.008,.005*s),(0,0,-.057*s)],ink)
        wing_obj=wing.done("翼",bird)
        animate(wing_obj,lambda u:dict(rot=(0,side*.21*sin(TAU*9*u+1.2*j),0)),3)

# 位移产生视差，实际景深由相机光圈和对焦距离控制。
cam_data=bpy.data.cameras.new("45 mm")
cam_data.lens=FOCAL
cam_data.sensor_width=36
cam_data.clip_end=250
cam_data.dof.use_dof=True
cam_data.dof.focus_object=base
cam_data.dof.aperture_fstop=FSTOP
cam=add("相机 · 横移",cam_data)
scene.camera=cam

def camera_path(u):
    x=(u-.5)*CAMERA_TRAVEL
    y=-.50+u*1.1
    z=.13*sin(pi*u)-.09
    return dict(loc=(x,y,z),rot=(pi/2+atan2(-z,18),0,atan2(x,20-y)))
animate(cam,camera_path)
scene.frame_set(N//2)
destination=bpy.path.abspath(opts.out)
if opts.frames or opts.still is not None:
    scene.render.image_settings.file_format='PNG'
    scene.render.image_settings.color_mode='RGB'
    scene.render.image_settings.compression=15
    if opts.frames:
        scene.render.filepath=str(Path(destination).resolve())+"/"
        bpy.ops.render.render(animation=True,scene=scene.name)
    else:
        scene.render.filepath=destination
        scene.frame_set(opts.still)
        bpy.ops.render.render(write_still=True,scene=scene.name)
else:
    scene.render.image_settings.file_format="FFMPEG"
    scene.render.ffmpeg.format="MPEG4"
    scene.render.ffmpeg.codec="H264"
    scene.render.ffmpeg.constant_rate_factor="HIGH"
    scene.render.ffmpeg.audio_codec="NONE"
    scene.render.filepath=destination
    if opts.movie:
        bpy.ops.render.render(animation=True,scene=scene.name)
