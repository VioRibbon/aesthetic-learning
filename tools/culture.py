"""历史建筑与古诗微景。由 studio.py 加载。"""

stone = ["#e3b681", "#f2cf97", "#cf9965", "#edc58e"]
wood, pine, water = "#76452c", "#146355", "#349eaa"
snowcap, gold, red = "#fff8df", "#ffb130", "#be381c"


def phase(t, a, end):
    p = min(1, max(0, (t-a)/(end-a)))
    return p*p*(3-2*p)


def mesh(verts, faces, color, parent=None, edge=0):
    data = b.data.meshes.new("Relief")
    data.from_pydata(verts, [], faces)
    ob = b.data.objects.new(data.name, data)
    s.collection.objects.link(ob)
    data.materials.append(mat(color))
    ob.parent = parent
    if edge:
        bevel = ob.modifiers.new("Rounded edges", 'BEVEL')
        bevel.width, bevel.segments = edge, 3
    return ob


def relief(profile, depth, color, parent=None, y=0, edge=.012):
    n = len(profile)
    v = [(x, y+d, z) for d in [-depth/2, depth/2] for x, z in profile]
    faces = [list(range(n)), list(reversed(range(n, n*2)))]
    faces += [(i, i+n, (i+1)%n+n, (i+1)%n) for i in range(n)]
    return mesh(v, faces, color, parent, edge)


def egg(loc, radii, color, parent=None):
    ob = ball(loc, 1, color, parent)
    ob.scale = radii
    return ob


def roundel(x, y, z, r, h, color, parent=None):
    return rod((x, y, z), (x, y, z+h), r, color, parent)


def arches(x, z, r, width, depth, count, key=None):
    for i in range(count):
        a, d = i*pi/count, (i+1)*pi/count
        top = key and i == count//2
        relief([(x+m*cos(u), z+m*sin(u)) for m, u in
                [(r, a), (r+width, a), (r+width, d), (r, d)]],
               depth, "#d96229" if top else stone[i%4], key if top else None, edge=.024)


def arch():
    camera(11.2, (4, -20, 5), (0, 0, .15))
    # This scene has its own material library, separate from the aqueduct.
    for color, shade in zip(stone, (.57, .69, .47, .62)):
        tree = mat(color).node_tree
        surface = tree.nodes["Principled BSDF"]
        surface.inputs["Roughness"].default_value = .83
        grain = tree.nodes.new("ShaderNodeTexNoise")
        grain.inputs["Scale"].default_value = 4
        grain.inputs["Detail"].default_value = 2
        rock = tree.nodes.new("ShaderNodeValToRGB")
        for stop, v in zip(rock.color_ramp.elements, (shade-.18, shade+.18)):
            stop.color = (v, v*.955, v*.875, 1)
        tree.links.new(grain.outputs["Fac"], rock.inputs["Fac"])
        tree.links.new(rock.outputs["Color"], surface.inputs["Base Color"])
    box((0, 0, -2.42), (7.6, 2.7, .25), "#757671")
    box((0, 0, -2.25), (7.4, 2.5, .14), stone[1])
    for x in [-2.57, 2.57]:
        box((x, 0, -2.03), (1.98, 2.16, .3), stone[2])
        for i in range(4):
            box((x, 0, -1.704+i*.34), (1.54, 1.68, .34), stone[i], .032)
        box((x, 0, -.434), (1.81, 1.93, .2), stone[0])
    key = group()
    arches(0, -.334, 2.03, .82, 1.55, 13, key)
    # Wooden formwork is taken away only after the keystone seats.
    support = group()
    for x in [-1.35, 0, 1.35]:
        box((x, 0, -1.22), (.14, .16, 1.92), wood, parent=support)
    for side in [-1, 1]:
        rod((side*1.35, 0, -1.75), (0, 0, -.32), .068, wood, support)
    box((0, 0, -.37), (3.5, .45, .2), wood, parent=support)
    for i in range(13):
        a = (i+.5)*pi/13
        x, z = 1.933*cos(a), -.334+1.933*sin(a)
        box((x, 0, z), (.458, .91, .16), "#995e33", .015, support).rotation_euler.y = pi/2-a
        if i in (3, 6, 9):
            rod((x, 0, -.34), (x, 0, z), .064, wood, support)

    def update(t):
        key.location.z = .51*(1-phase(t, .1, .49))
        support.scale.z = 1-.999*phase(t, .62, .94)
        support.location.z = -2.26*(1-support.scale.z)
    return update


def aqueduct():
    camera(12.5, (3, -19, 7), (0, 0, .22))
    box((0, 0, -2.25), (10.05, 4, .4), "#256c84", .18)
    box((0, 0, -2.03), (9, 3.9, .1), water)
    for side in [-1, 1]:
        box((3*side, 0, -1.83), (3.96, 3.89, .32), "#94ad63", .15)
    for z, m, w, depth in [(-1.61, 3, 2.86, .96), (.18, 3, 2.86, .85), (1.97, 6, 1.43, .76)]:
        for i in range(m+1):
            x = (i-m/2)*w
            box((x, 0, z+.02), (.24*w, depth, .41), stone[2], .025)
            if i < m:
                arches(x+w/2, z+.22, w*.38, w*.12, depth, 9)
        box((0, 0, z+.22+w*.5), (9.21, depth+.09, .12), stone[1], .026)
    box((0, 0, 2.972), (9.15, .95, .2), stone[2], .03)
    box((0, .37, 3.17), (9.15, .19, .31), stone[0], .025)
    box((0, 0, 3.08), (9.14, .69, .08), "#1e91bb")
    drops = [egg((0, -.09, 3.16), (.29, .13, .083), "#8bfbff") for i in range(8)]
    flows = [box((0, -1.23-.32*(i%3), -1.966), (.053, .41, .024), "#a9edeb") for i in range(5)]

    def update(t):
        for i, drop in enumerate(drops):
            drop.location.x = -4.22+8.44*((t+i/8)%1)
        for i, f in enumerate(flows):
            f.location.x = -1.14+.57*i
            f.location.y = .1-1.81*((t+i/5)%1)
    return update


def dome():
    camera(10.4, (0, -19, 6), (0, 0, .02))
    roundel(0, 0, -2.04, 3.05, .2, "#ac7454")
    roundel(0, 0, -1.84, 2.93, .05, "#7b4936")
    for i in range(-4, 5):
        for j in range(-4, 5):
            if i*i+j*j <= 17:
                box((i*.63, j*.63, -1.75), (.621, .621, .08), ["#ab6a49", "#efc9a8"][(i+j)%2], .015)
    for i in range(13):
        a = i*pi/12
        x, y = 2.77*cos(a), 2.77*sin(a)
        roundel(x, y, -1.72, .15, 1.69, stone[1])
        for z in [-1.72, -.22]:
            roundel(x, y, z, .21, .19, stone[2])
    for row in range(5):
        for i in range(14):
            verts = [(r*cos(u)*cos(a), r*cos(u)*sin(a), r*sin(u))
                     for r in (2.58, 2.89) for u in (row*.265, (row+1)*.265)
                     for a in (i*pi/14, (i+1)*pi/14)]
            mesh(verts, [(0,1,3,2), (4,6,7,5), (0,4,5,1), (2,3,7,6),
                         (0,2,6,4), (1,5,7,3)], stone[(row+i)%2], edge=.035)
    b.ops.mesh.primitive_torus_add(major_radius=.685, minor_radius=.134, location=(0, 0, 2.65))
    b.context.object.data.materials.append(mat("#ca8143"))
    light = b.data.lights.new("Sun patch", 'SPOT')
    light.energy, light.color, light.spot_size, light.spot_blend = 4300, (1, .74, .38), .31, .16
    light.shadow_soft_size = .015
    spot = b.data.objects.new(light.name, light)
    s.collection.objects.link(spot)
    spot.location = (0, 0, 2.65)

    def update(t):
        spot.rotation_euler = V((3.88*t-1.94, -.32, -4.36)).to_track_quat('-Z', 'Y').to_euler()
    return update

def column():
    camera(11.6, (5, -21, 4), (0, 0, -.22))
    for i in range(3):
        box((0, 0, -2.84+i*.19), (6.6-i*.7, 3.9-i*.54, .2), stone[2-i], .032)
    parts = []
    for i in range(5):
        verts = []
        n = 160
        for j in (i, i+1):
            for k in range(n):
                a = 2*pi*k/n
                r = .73-.036*j-.052*sin(10*a)**2
                verts.append((r*cos(a), r*sin(a), -2.37+.72*j))
        drum = mesh(verts, [list(reversed(range(n))), list(range(n, n*2))] +
                    [(j, (j+1)%n, (j+1)%n+n, j+n) for j in range(n)],
                    [stone[1], "#f7deb9"][i%2], edge=.012)
        parts.append(drum)
    cap = group()
    for z, r, h in [(1.23, .57, .09), (1.32, .62, .06), (1.38, .68, .07),
                    (1.45, .76, .09), (1.54, .8, .06)]:
        roundel(0, 0, z, r, h, stone[1], cap)
    box((0, 0, 1.72), (1.74, 1.74, .24), "#edcf9a", .025, cap)
    parts.append(cap)

    def update(t):
        for i, part in enumerate(parts):
            k = 1-phase(t, .13*i, .13*i+.28)
            part.location = ((1 if i%2 else -1)*1.8*k, 0, .21*i*k)
    return update


def beacon():
    camera(11.3, (3, -18, 6), (0, 0, -.18))
    signals = []
    for i in range(3):
        x, y, z = (i-1)*3.06, .36*(i-1), -1.24+.43*i
        egg((x, y, z-.77), (1.7, 1.34, .77), ["#56743f", "#759357", "#9da557"][i])
        box((x, y, z), (1.73, 1.56, .3), wood)
        for j in range(4):
            box((x, y, z+.295+j*.27), (1.5-.09*j, 1.29-.09*j, .27), stone[j], .025)
        box((x, y, z+1.31), (1.54, 1.39, .18), "#864c2b", .022)
        for a in [-1, 0, 1]:
            for d in [-.58, .58]:
                box((x+a*.61, y+d, z+1.53), (.29, .22, .32), stone[2], .024)
        box((x, y-.642, z+.52), (.36, .15, .71), "#382f27")
        for j in range(9):
            puff = ball((x, y, z+1.42), .18, ["#564b46", "#80736d", "#ada39c"][j//3])
            signals.append((puff, i, j, x, y, z))

    def update(t):
        for puff, i, j, x, y, z in signals:
            a = 2.14*t - .59*i
            h = min(max(0, a), j*.165)+.035*sin(13*t+j)
            puff.location = (x+.32*h+.095*sin(14*t+2*j), y, z+1.46+h)
            puff.scale = (phase(a, j*.097, j*.097+.14)*(.71+h*.78)+.001,)*3
    return update

def waterbase():
    egg((0, 0, -1.46), (4.3, 2.9, .59), "#276975")
    egg((0, 0, -1.27), (4.27, 2.85, .5), water)
    for x, y in [(-3, .9), (-2.7, -.9), (2.9, .84), (2.45, -1.1), (1.72, 1.65)]:
        for i in range(3):
            egg((x+.21*i, y-.11*i, -.92), (.24, .034, .018), "#abeae3")


def geese():
    camera(10, (2, -19, 7))
    waterbase()
    goose = group()
    egg((0, 0, -.23), (1.39, .74, .77), snowcap, goose)
    for side in [-1, 1]:
        egg((-.12, side*.42, -.16), (1.22, .38, .55), "#fcf7e9", goose).rotation_euler.y = .26
        for j in range(4):
            egg((-.49-j*.16, side*.698, -.42+.153*j), (.62-.02*j, .096, .128),
                ["#eae4dc", "#fffdfa"][j%2], goose).rotation_euler.y = .23
    for j in range(3):
        egg((-1.23-j*.08, 0, .03+j*.11), (.57-j*.045, .27, .17), snowcap, goose).rotation_euler.y = .48
    # A tapered, curved neck made of elliptical cross sections.
    v = []
    for j in range(31):
        t = j/30
        x, z = .83+.17*t-.22*sin(pi*t)+.19*sin(2*pi*t), .03+1.83*t
        r = .233+.136*(1-t)**5
        v.extend((x+r*cos(a*pi/16), r*sin(a*pi/16), z) for a in range(32))
    neck = mesh(v, [(j*32+i, j*32+(i+1)%32, j*32+(i+1)%32+32, j*32+i+32)
                    for j in range(30) for i in range(32)], snowcap, goose)
    for p in neck.data.polygons:
        p.use_smooth = True
    head = group((1, 0, 1.81), goose)
    egg((.13, 0, .013), (.47, .373, .39), snowcap, head)
    egg((.662, 0, -.05), (.44, .228, .149), "#f28319", head)
    egg((.776, 0, -.098), (.333, .22, .046), "#ce471c", head)
    egg((.52, 0, .095), (.144, .227, .147), "#eb6022", head)
    for side in [-1, 1]:
        ball((.285, side*.335, .107), .082, "#2f241e", head)
        ball((.318, side*.405, .133), .018, "#fff7e3", head)
        egg((.744, side*.198, -.008), (.063, .015, .024), "#a8381a", head)
    for i in range(5):
        x = -3.3+i*.23
        rod((x, .45, -1.1), (x+.21*(i-2), .45, .34+.49*sin(i*pi/4)), .055, "#4e832d")
    foot = group((-.32, -.64, -.647), goose)
    rod((0, 0, 0), (-.33, -.26, -.174), .078, "#ff4b18", foot)
    for j in range(3):
        egg((-.525, -.354+j*.1, -.17), (.29, .084, .067), "#fd4e18", foot).rotation_euler.z = .33-.35*j
    wakes = [egg((0, 0, 0), (1, 1, 1), "#baf8f3", goose) for i in range(3)]

    def update(t):
        goose.location.x = -1.1+1.97*t
        goose.location.z = .018*sin(8*pi*t)
        head.rotation_euler.y = -.33*phase(t, .17, .52)+.24*phase(t, .74, .96)
        foot.rotation_euler.z = .66*cos(8*pi*t)
        for i, wake in enumerate(wakes):
            a = (4*t+i/3)%1
            wake.location = (-.60-.88*a, -1.14-.32*a, -.829-.08*a)
            wake.scale = (.46*a+.038, .045*sin(pi*a)+.001, .035*sin(pi*a)+.001)
    return update


def hill(x, y, z, w, h, color, peak=False):
    outline = [(-1, 0), (-.45, .56), (-.23, .64), (0, 1), (.28, .68), (.41, .61), (1, 0)]
    relief([(x+u*w, z+v*h) for u, v in reversed(outline)], .32, color, y=y, edge=.04)
    if peak:
        relief([(x+u*w, z+v*h) for u, v in [(-.22, .65), (-.08, .76), (.06, .69),
               (.135, .77), (.28, .68), (0, 1)]], .05, "#e4f3f6", y=y-.179)


def snow():
    camera(10.5, (0, -22, 6))
    waterbase()
    for i, x in enumerate([-2.09, .17, 2.3]):
        hill(x, 1.48+.43*i, -1.21, 2.22, [3.34, 2.7, 2.39][i], ["#638aa0", "#436981", "#7c9ead"][i], True)
    for i, x in enumerate([-3.32, -2.37, 3.13]):
        hill(x, .12+.36*i, -1.13, 1.35, 1.47-.19*i, "#325466", True)
    boat = group((-.19, -.87, -.87))
    relief([(-1.58, .58), (-.97, .02), (.95, .02), (1.54, .58), (.97, .433),
            (-.95, .433)], .77, wood, boat, edge=.035)
    for side in [-1, 1]:
        rod((-.99, side*.393, .398), (.99, side*.393, .398), .048, stone[1], boat)
    box((0, 0, .51), (1.06, .55, .18), "#3c4f5c", parent=boat)
    egg((-.21, 0, .92), (.412, .33, .51), "#93502e", boat).rotation_euler.y = .4
    ball((-.032, 0, 1.419), .232, "#d59760", boat)
    b.ops.mesh.primitive_cone_add(vertices=40, radius1=.54, radius2=.045, depth=.38)
    hat = b.context.object
    hat.parent, hat.location = boat, (0, 0, 1.703)
    hat.rotation_euler.y = .16
    hat.data.materials.append(mat("#d0994e"))
    rod((-.1, -.24, 1.12), (.46, -.23, .86), .097, "#673317", boat)
    rod((.29, -.24, .81), (2.41, -.24, 1.71), .03, wood, boat)
    rod((2.41, -.24, 1.71), (2.41, -.24, -.116), .012, "#273b4d", boat)
    flakes = [ball((0, 0, 0), .038+.017*(i%3), "#e5f7ff") for i in range(47)]

    def update(t):
        boat.location.x = -.42+.37*t
        boat.location.z = -.87+.025*cos(4*pi*t)
        for i, flake in enumerate(flakes):
            a = (i*.618+1.1*t)%1
            flake.location = (4.23*sin(i*5.7)+.24*sin(i+7*t), .36-i%4*.45, 2.31-3.1*a)
            flake.scale = (max(.001, min(1, 9*a, 9*(1-a))),)*3
    return update

def tower():
    camera(11.5, (0, -23, 6))
    for i, x in enumerate([-2.69, .3, 2.61]):
        hill(x, 1.1+.38*i, -1.88, 2.1, [3.39, 2.59, 3.14][i], ["#4e6876", "#84989b", "#647b82"][i])
    sun = ball((1.46, 2.96, 1.49), .71, "#ff7a2a")
    box((0, 0, -2.21), (8.6, 4.33, .51), "#8c833f", .23)
    box((0, .13, -1.947), (8.54, 1.21, .16), "#eeb356", .08)
    for i in range(8):
        box((-.43+.61*i, -.15+.37*(i%3), -1.851), (.49, .072, .02), "#ffda81")
    x, y = -2.12, -.93
    for i in range(3):
        z = -1.94+i*1.36
        w = 1.67-i*.19
        box((x, y, z+.09), (w+.31, 1.7, .18), wood)
        for side in [-1, 1]:
            for d in [-.52, .52]:
                roundel(x+side*w*.431, y+d, z+.14, .088, .89, red)
        box((x, y+.46, z+.55), (w, .15, .83), "#624129")
        relief([(x-w*.92, z+1.07), (x+w*.92, z+1.07), (x+w, z+1.28),
                (x+w*.59, z+1.22), (x+w*.42, z+1.37), (x-w*.42, z+1.37),
                (x-w*.59, z+1.22), (x-w, z+1.28)], 1.7, "#1b545d", y=y, edge=.026)
        box((x, y, z+1.018), (1.66*w, 1.56, .11), gold)
        rod((x-.6*w, y-.67, z+.51), (x+.6*w, y-.67, z+.51), .037, red)
        for j in range(-3, 4):
            roundel(x+j*w*.19, y-.67, z+.19, .032, .31, red)
    for i in range(10):
        box((x+1.21-.23*i, -2, -.281+.136*i), (.26, .4, .142), "#b96337", .025)
    for off, h in [(1.21, -.43), (-.86, .79)]:
        rod((x+off, -2, -1.94), (x+off, -2, h), .061, wood)
    rod((x+1.3, -2.19, .01), (x-.95, -2.19, 1.34), .043, red)
    for i in range(5):
        roundel(x+1.21-.46*i, -2.19, -.26+.272*i, .032, .32, red)
    person = group((x, -2, 0))
    egg((0, 0, .194), (.161, .17, .29), gold, person)
    ball((0, 0, .48), .153, "#ffe6bb", person)
    egg((-.013, 0, .54), (.16, .161, .099), "#322628", person)
    ball((-.05, 0, .662), .068, "#322628", person)

    def update(t):
        sun.location.z = 1.64-1.75*t
        a = phase(t, .11, .88)
        person.location.z = -.169+1.224*a+.115*abs(sin(9*pi*a))
        person.location.x = x+1.21-2.07*a
    return update


def lotus():
    camera(11.3, (1, -20, 6), (0, 0, .226))
    waterbase()
    for x, y, r in [(-2.33, .21, 1.44), (1.98, .42, 1.14), (1.41, -1.39, .66)]:
        roundel(x, y, -.97, .067, .29, pine)
        egg((x, y, -.65), (r, .81*r, .086), "#65a535")
        for i in range(10):
            a = pi*i/5
            rod((x, y, -.56), (x+.92*r*cos(a), y+.75*r*sin(a), -.608), .012, "#b6d968")
    roundel(.03, 0, -1, .066, 1.34, "#468430")
    leaf = group((.03, 0, .34))
    for side in [-1, 1]:
        relief([(0, 0), (.26, .43), (.11, .84), (0, 1.05), (-.082, .26)],
               .22, ["#579931", "#83b53b"][int(side>0)], leaf, .035*side, .041).scale.x = side
    rod((0, -.159, .15), (0, -.1, 1.01), .022, "#c1dc44", leaf)
    insect = group()
    for i in range(10):
        egg((.29+i*.18, 0, .19+.035*i), (.146, .087-i*.004, .094-i*.004),
            ["#c72c14", "#ed531e"][i%2], insect)
    egg((.04, 0, .174), (.323, .199, .209), red, insect)
    for side in [-1, 1]:
        ball((-.263, side*.129, .206), .151, "#752622", insect)
        ball((-.34, side*.237, .246), .036, "#fff8d5", insect)
        for j in (-1, 0, 1):
            rod((j*.13, .06*side, .104), (j*.15, .108*side, -.132), .022, "#452e23", insect)
    wings = []
    for side in [-1, 1]:
        wing = group((0, 0, .31), insect)
        wings.append((wing, side))
        for j in [-1, 1]:
            w = group((.15*j, 0, 0), wing)
            w.rotation_euler.z = -.44*j*side
            egg((0, .83*side, 0), (.187, .851, .036), "#c3eff2", w)
            rod((0, 0, .031), (0, 1.59*side, .032), .015, "#718e8b", w)
            rod((-.045, 1.31*side, .03), (-.075, 1.49*side, .028), .03, red, w)

    def update(t):
        k = phase(t, .17, .83)
        insect.location = (1.8*(1-k), -.12*(1-k), 1.516+(1-k)*(.29+.11*sin(5*pi*t)))
        insect.rotation_euler.z = -.24
        for w, side in wings:
            w.rotation_euler.x = side*(.17+.27*sin(16*pi*t)*(1-k))
    return update


scenes = dict(arch=arch, aqueduct=aqueduct, dome=dome, column=column, beacon=beacon,
              geese=geese, snow=snow, tower=tower, lotus=lotus)
