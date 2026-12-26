"""分子、晶格和自然现象的动画。由 studio.py 加载。"""
from itertools import product

ivory, coal, red, teal, gold = "#fff7dd", "#343f4a", "#db4329", "#148379", "#edac39"


def ease(t):
    u = max(0, min(t, 1))
    return (1-cos(pi*u))/2


def fill_light():
    b.ops.object.light_add(type="AREA", location=(2,-5,-4))
    lamp = b.context.object
    lamp.rotation_euler = (-lamp.location).to_track_quat("-Z", "Y").to_euler()
    lamp.data.energy, lamp.data.size = 190, 6


def molecule(kind):
    fill_light()
    camera(7.5)
    pivot = group()
    if kind == "water":
        a = radians(52.25)
        center, outer = red, ivory
        points = [(i*sin(a), 0, -cos(a)) for i in [-1, 1]]
        pivot.location.z = .58
    elif kind == "ammonia":
        h = sqrt((1+2*cos(radians(107)))/3)
        center, outer = "#225eaa", ivory
        points = [(cos(i*tau/3)*sqrt(1-h*h), sin(i*tau/3)*sqrt(1-h*h), -h) for i in range(3)]
        pivot.location.z = .48
    else:
        center, outer = coal, red
        points = [(-1,0,0), (1,0,0)]
    ball((0,0,0), 1, center, pivot)
    for p in points:
        end = V(p)*2.45
        ball(end, .78 if kind=="co2" else .64, outer, pivot)
        for z in ([-.16,.16] if kind=="co2" else [0]):
            a = V((0,0,z))
            rod(a, a+end, .1 if kind=="co2" else .14, "#a69b83", pivot)

    def rotate(t):
        pivot.rotation_euler.z = (ease(t)*tau - pi/2 if kind=="ammonia" else sin(tau*t)*1.15)
        if kind != "ammonia":
            camera(7.6 if kind == "co2" else 7.2, (0,-16,5*sin(pi*t)))
    return rotate


def lattice(salt):
    fill_light()
    pivot = group()
    camera(10.8 if salt else 9, (0,-16,8))
    points = list(product(range(-1,2), repeat=3)) if salt else [
        (i,j,k) for i,j,k in product((-1,1),repeat=3) if i*j*k>0]
    shell = group(parent=pivot)
    for i,j,k in points:
        p = V((i,j,k))
        if salt:
            if not p.length: continue
            ion = (i+j+k)%2
            ball(p*1.31, .64 if ion else .39, "#60b056" if ion else "#765bc2", shell if p.length>1 else pivot)
        else:
            ball(p*1.21, .51, coal, pivot)
            rod((0,0,0), p*1.21, .13, "#a4bbb6", pivot)
    ball((0,0,0), .39 if salt else .56, "#765bc2" if salt else coal, pivot)

    def rotate(t):
        pivot.rotation_euler.z = .75 + ease(t)*pi
        if salt:
            s.camera.data.ortho_scale = 10.8 - 3*ease(t*2)
            for o in shell.children:
                o.scale = (max(.001,1-ease(t*3)),)*3
    return rotate


scenes = {
    "water-angle": lambda: molecule("water"),
    "co2": lambda: molecule("co2"),
    "ammonia": lambda: molecule("ammonia"),
    "salt": lambda: lattice(True),
    "diamond": lambda: lattice(False),
}

def dna():
    camera(10, (0,-16,4))
    pivot = group()
    palette = ["#eb9340","#7d53a8","#53ad62","#d23931"]
    for side in (0, 1):
        tint = ["#226ba5", "#009b95"][side]
        for i in range(23):
            a = pi*side+i*tau/10.5
            p = V(((i-11)*.36, 1.1*cos(a), 1.1*sin(a)))
            ball(p,.16,tint,pivot)
            if i:
                rod(prev, p, .115, tint, pivot)
            prev = p
            rod(p, (p.x,0,0), .103, palette[(i%4)^side], pivot)
    def spin(t):
        pivot.rotation_euler.x = tau*ease(t)
        pivot.rotation_euler.y = -.23
    return spin


def germination():
    camera(8, (0,-18,2))
    for x,z in [(-1.08,0),(-.65,.5),(-1.32,.27),(.71,.32),(1.49,.22),(.86,-.05)]:
        pebble = ball((x,.36,z-.5), .32, "#a0744e")
        pebble.scale = (1.42,.83,.77)
    plant = group()
    for side in (-1,1):
        bean = ball((.45*side,0,0),.49,"#b3471f",plant)
        bean.scale=(1.06,.84,1.46)
        bean.rotation_euler.y=side*.43
        ball((.21*side,-.35,.06),.11,"#ffd991",plant).scale=(.64,.52,1.85)
    tip = group(parent=plant)
    rod((0,0,0),(0,0,1),.064,"#649535",tip)
    for k in [-1,1]:
        leaf=group((0,0,.89), tip)
        leaf.rotation_euler.y=k*1.23
        ball((0,0,.65),1,"#72b536",leaf).scale=(.29,.13,.72)
        rod((0,-.123,.08),(0,-.123,1.24),.017,"#d3e968",leaf)
    root=group()
    last=(0,0,0)
    for i in range(1,14):
        p=(.14*sin(i*.54),0,-i*.158)
        rod(last,p,.135-i*.0085,"#fae7b0",root)
        ball(p,.135-i*.0085,"#fae7b0",root)
        if i in (5,7,9,10):
            rod(p,(p[0]+(-1)**i*.44,0,p[2]-.4),.035,"#ebc687",root)
        last=p
    def grow(t):
        plant.location.z=.48*ease(2*t-1)
        tip.scale=(.01+.93*ease(2.3*t-1.3),)*3
        root.scale.z=.08+.84*ease(t*1.85)+plant.location.z/2
        root.location.z=plant.location.z
    return grow


def eclipse():
    camera(11, (0,-20,4))
    sun = mat("#ffb127")
    shader = sun.node_tree.nodes.get("Principled BSDF")
    shader.inputs["Emission Color"].default_value=(1,.32,.01,1)
    shader.inputs["Emission Strength"].default_value=.8
    ball((-3.5,0,0),1.35,sun)
    ball((0,0,0),.88,"#227eb7")
    for i in range(3):
        for j in range(5):
            a,beta = i*2.15+j*.22, .92-i*.59-j*.21
            p = V((cos(a)*cos(beta),sin(a)*cos(beta),sin(beta)))
            hill = ball(p*.851, .21, "#8fbc53")
            hill.rotation_euler=p.to_track_quat("Z","Y").to_euler()
            hill.scale=(1,1.24,.29)
    shade=mat("#614264")
    shade.node_tree.nodes.get("Principled BSDF").inputs["Roughness"].default_value=1
    nodes=shade.node_tree
    mix=nodes.nodes.new("ShaderNodeMixShader")
    clear=nodes.nodes.new("ShaderNodeBsdfTransparent")
    mix.inputs[0].default_value=.26
    nodes.links.new(clear.outputs[0],mix.inputs[1])
    nodes.links.new(nodes.nodes.get("Principled BSDF").outputs[0],mix.inputs[2])
    nodes.links.new(mix.outputs[0],nodes.nodes.get("Material Output").inputs[0])
    b.ops.mesh.primitive_cone_add(vertices=64, radius1=.86, radius2=.49, depth=4.6)
    finish((2.3,0,0),shade,None).rotation_euler.y=pi/2
    moon=ball((3,0,0), .38, "#fce9c1")
    color=moon.active_material.node_tree.nodes.get("Principled BSDF").inputs["Base Color"]
    def move(t):
        a=.88*(1-ease(t*1.22))
        moon.location=(3*cos(a),0,3*sin(a))
        dark=ease(1-moon.location.z)
        color.default_value=(1-.39*dark,.82-.72*dark,.53-.51*dark,1)
    return move


def lever():
    camera(10, (2,-18,5), (0,0,-.3))
    box((0,0,-2.11),(6.6,1.9,.27), "#805034", .09)
    box((0,0,-1.96),(6.2,1.62,.14),gold)
    for y in (-.5,.5):
        box((0,y,-1),(.69,.23,1.85),teal)
        rod((0,y,0),(0,y+.13,0),.35,teal)
    pivot=group()
    rod((0,-.75,0),(0,.8,0),.18,gold)
    box((0,0,0),(8.45,.76,.31),"#b97439",parent=pivot)
    for x in range(-4,5):
        box((.9*x,-.39,0),(.054,.035,.21),ivory,.005,pivot)
    def weight(x,color):
        hook=group((x,0,0),pivot)
        box((0,0,.53),(.8,.78,.75),color,.085,hook)
        box((0,0,.52),(.82,.8,.12),gold,.015,hook)
        return hook
    weight(-1.8,teal)
    top=weight(-1.8,teal)
    top.location.z=.75
    other=weight(1.8,red)
    def tilt(t):
        f=ease((t-.16)*1.55)
        other.location.x=1.8*(1+f)
        pivot.rotation_euler.y=-.32*(1-ease((t-.32)*1.5))
    return tilt


def pulley():
    camera(8.25,(3,-18,3))
    c=group((0,0,.62))
    wheel=group(parent=c)
    for y in [-.17,.17]:
        rod((0,y-.05,0),(0,y+.05,0),.82,"#ae672b",wheel)
        rod((0,y-.055,0),(0,y+.055,0),.71,gold,wheel)
    rod((0,-.18,0),(0,.18,0),.71,coal,wheel)
    for i in range(6):
        a=i*pi/3
        x,z=.5*cos(a),.5*sin(a)
        rod((x,-.24,z),(x,-.221,z),.13,"#934321",wheel)
    box((0,0,1.95),(3.85,.92,.32),"#86502b")
    for y in (-.31,.31):
        box((0,y,1.23),(.27,.12,1.3),teal)
    rod((0,-.43,.62),(0,.45,.62),.16,gold)
    for i in range(32):
        def p(j):
            return (.78*cos(j*pi/32),0,.62+.78*sin(j*pi/32))
        rod(p(i),p(i+1),.07,"#d7953d")
    ends = [group((x,0,0)) for x in (-.78,.78)]
    ropes = [rod((x,0,-.5),(x,0,.5),.07,"#d7953d") for x in (-.78,.78)]
    box((0,0,-.38),(1.22,.95,.77),"#bf7436",.04,ends[0])
    for x in (-.46,.46):
        box((x,0,-.38),(.1,1,.8),coal,.01,ends[0])
    ball((0,0,-.12),.17,red,ends[1])
    def hoist(t):
        f=ease(t)
        wheel.rotation_euler.y=.91*f/.78
        for i,length in enumerate([1.94-.91*f,.59+.91*f]):
            ends[i].location.z=.62-length
            ropes[i].location.z=.62-length/2
            ropes[i].scale.z=length
    return hoist


scenes.update({"dna":dna,"germination":germination,"lunar-eclipse":eclipse,"lever":lever,"pulley":pulley})
