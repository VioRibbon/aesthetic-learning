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
    from base64 import b64decode
    art = source.parents[1] / "art"
    camera(9.9, (0,-20,0))
    fill_light()

    def ramp(tree, value, stops):
        node = tree.nodes.new("ShaderNodeValToRGB")
        colors = node.color_ramp.elements
        colors.remove(colors[1])
        for i, (position, rgb) in enumerate(stops):
            stop = colors.new(position) if i else colors[0]
            stop.position, stop.color = position, (*rgb,1)
        tree.links.new(value, node.inputs[0])
        return node.outputs[0]

    sun = mat("#ffb127")
    ball((-3.2,0,0),1.4,sun)
    tree = sun.node_tree
    glow = tree.nodes.new("ShaderNodeEmission")
    facing = tree.nodes.new("ShaderNodeLayerWeight").outputs["Facing"]
    tree.links.new(ramp(tree, facing, [(0,(1.7,.85,.11)), (.7,(1.2,.31,.02)), (1,(1,.12,.01))]), glow.inputs[0])
    tree.links.new(glow.outputs[0], tree.nodes["Material Output"].inputs[0])

    earth = ball((0,0,0),1.05,"#227eb7")
    earth.rotation_euler.z = -1.4
    tree = earth.active_material.node_tree
    land = b64decode((art/"land.js").read_text(encoding="utf8").split("base64,")[1])
    atlas = b.data.images.new("land.png", width=1, height=1)
    atlas.pack(data=land, data_len=len(land))
    atlas.source = "FILE"
    coast = tree.nodes.new("ShaderNodeTexImage")
    coast.image = atlas
    terrain = ramp(tree, coast.outputs[0], [(0,(.025,.24,.49)), (1,(.36,.63,.16))])
    tree.nodes["Principled BSDF"].inputs["Roughness"].default_value = .58
    tree.links.new(terrain, tree.nodes["Principled BSDF"].inputs["Base Color"])

    # 太阳和地球的外公切线同时决定影锥轮廓和月面变色的边界。
    k = (1.4-1.05)/3.2
    scale = sqrt(1-k*k)
    shade = mat("#614264")
    tree = shade.node_tree
    axis = tree.nodes.new("ShaderNodeSeparateXYZ")
    tree.links.new(tree.nodes.new("ShaderNodeTexCoord").outputs["Generated"], axis.inputs[0])
    fade = ramp(tree, axis.outputs["Z"], [(0,(.46,)*3), (.68,(.33,)*3), (1,(0,)*3)])
    # 只画背面，避免紫色蒙在月面上。轮廓随观察方向渐隐。
    opacity = tree.nodes.new("ShaderNodeMath")
    opacity.operation = "MULTIPLY"
    tree.links.new(fade, opacity.inputs[0])
    tree.links.new(ramp(tree, axis.outputs["Y"], [(.5,(0,)*3), (.64,(1,)*3)]), opacity.inputs[1])
    mix = tree.nodes.new("ShaderNodeMixShader")
    ink = tree.nodes.new("ShaderNodeEmission")
    ink.inputs[0].default_value = (.13,.07,.29,1)
    tree.links.new(opacity.outputs[0], mix.inputs[0])
    tree.links.new(tree.nodes.new("ShaderNodeBsdfTransparent").outputs[0], mix.inputs[1])
    tree.links.new(ink.outputs[0], mix.inputs[2])
    tree.links.new(mix.outputs[0], tree.nodes["Material Output"].inputs[0])
    b.ops.mesh.primitive_cone_add(vertices=96, radius1=1.05/scale, radius2=(1.05-4.6*k)/scale,
                                  depth=4.6, end_fill_type="NOTHING")
    cone = finish((2.3,0,0),shade,None)
    cone.rotation_euler.y = pi/2
    cone.visible_shadow = cone.visible_glossy = False

    moon = ball((3,0,0), .49, "#fce9c1")
    for loop in moon.data.loops:
        x, y, z = moon.data.vertices[loop.vertex_index].co
        moon.data.uv_layers.active.data[loop.index].uv = (.5+x, .5+z)
    tree = moon.active_material.node_tree
    texture = tree.nodes.new("ShaderNodeTexImage")
    texture.image = b.data.images.load(str(art/"lunar.webp"))
    edge = tree.nodes.new("ShaderNodeVectorMath")
    edge.operation = "DOT_PRODUCT"
    edge.inputs[1].default_value = (k/1.2,0,scale/1.2)
    tree.links.new(tree.nodes.new("ShaderNodeNewGeometry").outputs["Position"], edge.inputs[0])
    tint = ramp(tree, edge.outputs["Value"], [(.68,(.94,.11,.038)), (1.05/1.2,(1,.31,.09)), (1,(1,.92,.77))])
    surface = tree.nodes.new("ShaderNodeVectorMath")
    surface.operation = "MULTIPLY"
    tree.links.new(texture.outputs[0], surface.inputs[0])
    tree.links.new(tint, surface.inputs[1])
    shader = tree.nodes["Principled BSDF"]
    shader.inputs["Roughness"].default_value = .86
    tree.links.new(surface.outputs[0], shader.inputs["Base Color"])

    def move(t):
        a=.85*(1-ease(t*1.22))
        moon.location=(3*cos(a),0,3*sin(a))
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
    for side in (-1,1):
        box((2.34*side,-.41,-.13),(3.71,.07,.56),"#59321f",.025,pivot)
        for i in range(1,5):
            x = .9*side*i
            box((x,-.45,.085),(.065,.02,.13),ivory,.005,pivot)
            label = b.data.curves.new("刻度","FONT")
            label.body, label.size = str(i), .49
            label.align_x = label.align_y = "CENTER"
            label.materials.append(mat(ivory))
            digit = b.data.objects.new("刻度",label)
            s.collection.objects.link(digit)
            digit.parent, digit.location = pivot, (x,-.46,-.18)
            digit.rotation_euler.x = pi/2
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
