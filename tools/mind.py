"""心理与艺术书的桌面小实验，由 studio.py 加载。"""


def ease(t):
    t = max(0, min(1, t))
    return t*t*(3-2*t)


def sculpt(name, vertices, faces, color, parent=None):
    mesh = b.data.meshes.new(name)
    mesh.from_pydata(vertices, [], faces)
    obj = b.data.objects.new(name, mesh)
    s.collection.objects.link(obj)
    obj.parent = parent
    mesh.materials.append(mat(color))
    for face in mesh.polygons:
        face.use_smooth = True
    return obj


def turn(profile, color, parent=None, lobes=0, width=0):
    n = 64
    vertices = []
    for r, z in profile:
        for j in range(n):
            a = tau*j/n
            x = r*(1+.023*cos(lobes*a)) if lobes else r
            vertices.append((x*cos(a), x*sin(a), z+width*cos(lobes*a)*max(0,z)))
    faces = [(j, j+1 if (j+1)%n else j+1-n, j+n+1 if (j+1)%n else j+1, j+n)
             for j in range(len(vertices)-n)]
    return sculpt("Profile", vertices, faces, color, parent)


def leaf(parent, loc, r, yaw=0):
    blade = group(loc, parent)
    blade.rotation_euler.z = yaw
    blade.scale = (r, r, r)
    verts = []
    for i in range(15):
        u = i/14
        rise = .13*sin(pi*u)+.32*u
        for j in [-1,0,1]:
            verts.append((u, j*.29*sin(pi*u), rise+(.08 if not j else .02*j)*sin(pi*u)))
    sculpt("Leaf", verts, [(i,i+3,i+4,i+1) for i in range(41) if i%3 != 2], "#43813d", blade)
    return blade


def base(w, h, z, color="#e5b777"):
    box((0,0,z-.23), (w,h,.38), "#8c482c", .16)
    box((0,0,z-.08), (w+.02,h+.02,.14), "#b66c31", .06)
    box((0,0,z-.055), (w-.13,h-.13,.11), color, .05)


def proximity():
    camera(11.5, (0,-10,13))
    base(10.52,5.4,-1)
    apples = []
    for i in range(6):
        p = group((0,0,-.36))
        p.rotation_euler.z = (-.23,1.12,2.5,-.76,2.58,.88)[i]
        apples.append(p)
        turn([(.001,-.54),(.14,-.59),(.29,-.64),(.44,-.56),(.56,-.36),(.65,-.1),
              (.68,.16),(.63,.39),(.51,.55),(.36,.61),(.19,.56),(.07,.43),(.001,.4)],
             "#c82419", p, 5, .04)
        rod((0,0,.38),(.11,.03,.82),.037,"#5e301e",p)
        leaf(p,(.08,.02,.7),.54)
    def move(t):
        for i, p in enumerate(apples):
            u = ease((t-.1-.05*(i//2))/.57)
            p.location.x = (i-2.5)*1.51+((i//2-1)*.62-(i%2-.5)*.06)*u
            p.location.y = .53*u*(1 if i//2 != 1 else -1)
    return move


def similarity():
    camera(10.3, (0,-5,16))
    mat("#538045").node_tree.nodes["Principled BSDF"].inputs["Roughness"].default_value = .84
    box((0,0,-.58), (8.05,5.5,.34), "#538045", .13)
    box((0,0,-.79), (7.99,5.43,.23), "#89603b", .11)
    red = mat("#d31b20")
    yellow = mat("#ffc52d")
    convert = red.copy()
    socket = lambda m:m.node_tree.nodes["Principled BSDF"].inputs["Base Color"]
    for i in range(5):
        for j in range(4):
            p = group(((i-2)*1.46,(j-1.5)*1.31,.56))
            rod((0,0,-1),(0,0,0),.042,"#4c772e",p)
            for a in [-.46,2.68]:
                leaf(p,(0,0,-.68),.77,a).rotation_euler.y = -.53
            turn([(.01,-.4),(.23,-.33),(.38,-.16),(.405,.05),(.36,.45),
                  (.3,.41),(.31,.09),(.22,-.12),(.01,-.16)],red if i%2==0 else convert,p,5,.29)
            for k in range(3):
                ball((.12*cos(tau*k/3),.12*sin(tau*k/3),.05),.062,"#573719",p)
    def color(t):
        u = ease((t-.14)/.60)
        socket(convert).default_value = [a+(c-a)*u for a,c in zip(socket(red).default_value, socket(yellow).default_value)]
    return color


def closure():
    camera(10,(0,-1,16))
    box((0,0,-.275),(6.8,5.58,.31),"#c08949",.12)
    box((0,0,-.06),(6.64,5.42,.12),"#e8b973",.05)
    shells = []
    for i in range(12):
        a = tau*i/12
        p = group((1.93*sin(a),1.93*cos(a),.015))
        p.rotation_euler.z = -a
        vertices = []
        for j in range(13):
            u = j/12
            for k in range(49):
                theta = (k/48-.5)*1.2
                r = (.07+.86*u)*(1+.024*cos(pi*k/3))
                vertices.append((r*sin(theta),r*cos(theta)-.47,
                                 (.22*sin(pi*u)**.56+.03)*(cos(2*theta)+.14*cos(pi*k/3))))
        shell = sculpt("Scallop",vertices,[(k,k+1,k+50,k+49) for k in range(12*49) if k%49<48],"#fff4db",p)
        shell.modifiers.new("Shell", "SOLIDIFY").thickness = .02
        if i%3==0:
            shells.append(p)
    def remove(t):
        for i,p in enumerate(shells):
            u = ease(2.9*t-.42*i-.2)
            p.scale = (1-u,)*3
            p.location.z = .015+.84*sin(pi*u)
            p.hide_render = u == 1
    return remove


def continuity():
    camera(10,(0,-3,16))
    box((0,0,-.38),(8.49,5.25,.44),"#9d704e",.14)
    box((0,0,-.11),(8.55,5.3,.27),"#7daa4a",.13)
    for angle in [-.5,.5]:
        cross = group()
        cross.rotation_euler.z = angle
        box((0,0,.05+angle*.012),(9.04,.72,.085),"#f4d594",.024,cross)
        for i in range(-8,9):
            if abs(i) >= 2:
                box((i*.51,0,.10),(.47,.61,.08),"#fff2cb",.045,cross)
    for x,y in [(-3.55,0),(3.55,0),(-1,1.98),(.65,-1.9)]:
        rod((x,y,0),(x,y,.58),.075,"#754426")
        for z,d,c in [(.51,.39,"#166648"),(.86,.32,"#287f38"),(1.2,.24,"#62a829")]:
            ball((x,y,z),d,c).scale.z = 1.6
    marble = ball((0,0,.47),.33,"#b72015")
    def move(t):
        x = 3.63*(2*ease((t-.08)/.84)-1)
        marble.location = (x, x*tan(.5),.47)
    return move


def chunking():
    camera(11,(0,-15,6),(0,0,1.28))
    base(10.1,4.31,-.58,"#2b6259")
    tiles = []
    for i,d in enumerate("314159265"):
        g = group((0,0,-.12))
        tiles.append(g)
        box((0,0,0),(.88,.8,.92),"#fff3ce",.08,g)
        b.ops.object.text_add()
        digit = finish((0,-.404,0),"#193e50",g)
        digit.rotation_euler.x=pi/2
        digit.data.body = d
        digit.data.align_x=digit.data.align_y="CENTER"
        digit.data.size = 1.04
        digit.data.extrude = .013
    def move(t):
        for i,g in enumerate(tiles):
            u = ease((t-.1)/.67)
            g.location.x = (i-4)*.94+.65*(i//3-1)*u
            g.location.z = -.12+.5*sin(pi*u)
    return move


def value():
    camera(10, (0,-16,4.35))
    s.world.color = (.21,.25,.34)
    key, fill = (obj for obj in s.objects if obj.type == "LIGHT")
    key.data.size, key.data.energy = 2.1, 1300
    fill.data.energy = 180
    base(8.45,4.55,-1.66,"#587977")
    turn([(.001,-1.66),(.92,-1.66),(.95,-1.59),(.9,-1.51),(.98,-1.31),
          (1.24,-1.03),(1.39,-.63),(1.43,-.24),(1.39,.14),(1.23,.45),
          (.91,.75),(.59,.94),(.43,1.14),(.4,1.38),(.44,1.58),(.59,1.79),
          (.60,1.85),(.55,1.88),(.47,1.83),(.36,1.62),(.33,1.17),(.76,.68),(.01,.55)],"#f2fcf8")
    for r,z in [(.94,-1.60),(.433,1.16),(.41,1.27),(.59,1.83)]:
        turn([(r,z-.024),(r+.02,z),(r,z+.024)],"#427899")
    def relight(t):
        a = 1.4*(2*ease((t-.1)/.78)-1)
        key.location = (5.9*sin(a),-5.9*cos(a),4.1)
        key.rotation_euler = (-key.location).to_track_quat("-Z","Y").to_euler()
    return relight


def perspective():
    cam = s.camera
    cam.data.type, cam.data.lens = "PERSP", 27
    box((0,0,-.24),(7.45,9.8,.4),"#84532e",.1)
    box((0,0,-.02),(7.5,9.82,.18),"#86ae44",.085)
    box((0,0,.075),(3.78,9.81,.12),"#e7c98b",.04)
    for k in range(-7,8):
        box((0,.63*k,.22),(3.25,.31,.18),"#824125",.035)
    for sign in [-1,1]:
        x = sign*1.19
        box((x,0,.45),(.18,9.77,.28),"#274059",.027)
        box((x,0,.61),(.2,9.77,.07),"#aac7de",.024)
        for j in [-3,-1,1,3]:
            x = sign*2.74
            rod((x,j,.06),(x,j,.93),.104,"#7f432a")
            ball((x,j,1.41),.53,"#376834").scale.z = 1.72
            ball((x,j,1.83),.445,"#7d9b2b").scale.z = 1.83
    def lower(t):
        u = ease((t-.05)/.83)
        a = radians(85-67*u)
        r = 16-4*u+.65*sin(pi*u)
        cam.location = (0,-r*cos(a),.36+r*sin(a))
        cam.rotation_euler = (pi/2-a,0,0)
    return lower


def balance():
    camera(10, (0,-16,5), (0,0,.44))
    base(8.83,4.4,-1.39,"#eed7af")
    citrus = group((-2.65,0,-.04))
    orange = ball((0,0,0),1.36,"#ed7a13",citrus)
    orange.scale.z = .99
    rod((0,0,1.3),(.08,.04,1.58),.067,"#7e4627",citrus)
    leaf(citrus,(0,0,1.43),1.1,.45)
    leaf(citrus,(0,0,1.4),.68,2.57)
    plums=[]
    for i in range(3):
        p=group((0,0,-.72))
        plum=ball((0,0,0),.61,"#602455",p)
        plum.scale.z=1.1
        rod((0,0,.62),(.12,.05,.91),.036,"#5e301e",p)
        leaf(p,(.06,.03,.79),.46,i*2)
        plums.append(p)
    def arrange(t):
        for i, p in enumerate(plums):
            u = ease((t-.06*(2-i)-.09)/.64)
            p.location.x = -.57+1.35*i+1.34*u
            p.location.y = (-.38,.53,-.34)[i]
            p.rotation_euler.y = .08*sin(pi*u)
    return arrange


def rhythm():
    camera(11.5, (5,-16,5.2), (0,0,.14))
    base(9.9,3.25,-1.52,"#bc8056")
    arches = []
    for i in range(6):
        x = (i-2.5)*1.8
        for z,w,h in [(-1.42,.68,.20),(-1.23,.53,.18),(.52,.48,.16),(.67,.64,.14)]:
            box((x,0,z),(w,w,h),"#f2ce96",.032)
        rod((x,0,-1.16),(x,0,.46),.205,"#ffe1bf")
        if i==5:
            break
        g = group((x+.9,0,.735))
        arches.append(g)
        for j in range(13):
            a = pi*(j+.5)/13
            verts=[(r*cos(u),y,r*sin(u)) for u in (a-.118,a+.118)
                   for r in (.691,.895) for y in (-.25,.25)]
            brick = sculpt("Arch",verts,[(0,1,3,2),(4,6,7,5),(0,2,6,4),(1,5,7,3),
                                         (0,4,5,1),(2,3,7,6)],"#e7a567" if j%2==0 else "#b95234",g)
            for f in brick.data.polygons:
                f.use_smooth=False
            brick.modifiers.new("Chamfer","BEVEL").width=.012
    def build(t):
        for i,g in enumerate(arches):
            u = ease((t-.155*i)/.29)
            g.scale = (1,u, u)
            g.hide_render = u<.04
    return build


scenes = {f.__name__: f for f in [proximity, similarity, closure, continuity, chunking,
                                  value, perspective, balance, rhythm]}
