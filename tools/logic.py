"""折纸、拼分数、排队与查找。由 studio.py 在 Blender 后台加载。"""

red, sky, jade, gold = "#bf402e", "#3779a5", "#258770", "#e9902c"
cream, ink, walnut = "#fff1cb", "#26384a", "#87502f"


def step(t, a, z):
    p = min(1, max(0, (t - a) / (z - a)))
    return p * p * (3 - 2 * p)


def disk(x, y, z, r, h, color, parent=None):
    return rod((x, y, z), (x, y, z + h), r, color, parent)


def prism(points, z, h, color, parent=None, bevel=.012):
    n = len(points)
    mesh = b.data.meshes.new("paper")
    mesh.from_pydata([(x, y, k) for k in [z, z+h] for x, y in points], [],
                      [list(reversed(range(n))), list(range(n, 2*n))] +
                      [(i, (i+1)%n, n+(i+1)%n, i+n) for i in range(n)])
    obj = b.data.objects.new("paper", mesh)
    s.collection.objects.link(obj)
    obj.parent = parent
    obj.data.materials.append(mat(color))
    edge = obj.modifiers.new("edge", "BEVEL")
    edge.width, edge.segments = bevel, 3
    return obj


def arc(radius, start, end):
    return [(radius*cos(a), radius*sin(a)) for a in
            (start + (end-start)*i/40 for i in range(41))]


def number(parent, value, position, size):
    face = b.data.curves.new("label", "FONT")
    face.body = str(value)
    face.size, face.extrude = size, .012
    face.align_x = face.align_y = "CENTER"
    obj = b.data.objects.new("number", face)
    s.collection.objects.link(obj)
    face.materials.append(mat(cream))
    obj.parent, obj.location = parent, position
    obj.rotation_euler.x = pi/2


def cube_net():
    whole = group()
    side = 2
    def square(parent, x, y, color):
        box((x, y, 0), (side-.08, side-.08, .074), color, .03, parent)
        for sign in [-1, 1]:
            for axis in [0, 1]:
                offset = sign*.84
                box((x+axis*offset, y+(1-axis)*offset, 0),
                    (.022 if axis else 1.7, 1.7 if axis else .022, .085), cream, .006, parent)
    square(whole, 0, 0, "#244e77")
    left, right = [group((x, 0, 0), whole) for x in [-1, 1]]
    front, back = [group((0, y, 0), whole) for y in [-1, 1]]
    lid = group((side, 0, 0), right)
    square(left, -1, 0, "#65b6d4")
    square(right, 1, 0, "#448aba")
    square(front, 0, -1, "#58b9bf")
    square(back, 0, 1, "#5586b7")
    square(lid, 1, 0, gold)
    prism([(1+r*cos(i*pi/5+pi/2), r*sin(i*pi/5+pi/2))
           for i, r in enumerate([.65, .33]*5)], -.05, .10, cream, lid)

    def update(t):
        a = step(t, .09, .62)
        # 盖子竖起时整体最高：镜头先上移跟住，等盖子翻过顶点再压低视角拉近，收在与书页相近的倾角
        k, rise = step(t, .45, 1), step(t, .10, .75)
        tilt = .902 - .378*k
        target = V((-.162, .727, .139))*rise
        camera(10.8 - 4.1*k, target + 20.4*V((.3162*cos(tilt), -.9487*cos(tilt), sin(tilt))), target)
        whole.location = (-1+a, .24, -.75*a)
        whole.rotation_euler.z = -.32*step(t, .63, .98)
        left.rotation_euler.y = a*pi/2
        front.rotation_euler.x = -a*pi/2
        back.rotation_euler.x = a*pi/2
        right.rotation_euler.y = -a*pi/2
        lid.rotation_euler.y = -step(t, .60, .95)*pi/2
    return update


def equal_parts():
    camera(width=9.35, eye=(0, -8, 15))
    slices = []
    for x, count in [(-2.24, 2), (2.24, 4)]:
        disk(x, 0, -.24, 2.06, .17, "#578f86")
        disk(x, 0, -.07, 2.00, .07, cream)
        for i in range(count):
            a, end = 2*pi*i/count, 2*pi*(i+1)/count
            piece = group()
            slices.append((piece, x, (a+end)/2, i<count/2))
            prism([(0, 0)] + arc(1.84, a, end), .01, .25, "#bb5926", piece, .04)
            prism([(0, 0)] + arc(1.69, a, end), .25, .046, "#d74022", piece)
            prism([(0, 0)] + arc(1.64, a, end), .29, .062, "#ffbf48", piece)
            for j in range(12//count):
                k = a+(j+.5)*pi/6
                xx, yy = 1.26*cos(k), 1.26*sin(k)
                disk(xx, yy, .35, .21, .075, "#b52c16", piece)
                for d in (0, 2.1, 4.2):
                    disk(xx+.10*cos(k+d), yy+.10*sin(k+d), .425, .021, .008, "#ffa155", piece)
                leaf = ball((.76*cos(k), .76*sin(k), .37), .16, "#52892b", piece)
                leaf.scale = (1.15, .53, .27)
                leaf.rotation_euler.z = k+.65

    def update(t):
        for piece, x, a, lift in slices:
            d = .05+.30*(step(t, .10, .43)-step(t, .58, .89))
            k = step(t, .49, .89) if lift else 0
            piece.location = (x+d*cos(a), d*sin(a)+.53*k-.30, .56*k)
    return update


def triangle_sum():
    camera(width=9.2, eye=(0, -.01, 16))
    points = [(-3.1, -.28), (3.1, -.28), (-.75, 2.38)]
    prism(points, 0, .08, "#ebbf67")
    box((0, -2.05, 0), (6.25, .035, .08), walnut)
    angles = []
    for i, (x, y) in enumerate(points):
        following, previous = points[(i+1)%3], points[i-1]
        a = atan2(following[1]-y, following[0]-x)
        z = atan2(previous[1]-y, previous[0]-x)
        if z<a:
            z += 2*pi
        sector = group()
        prism([(0, 0)]+arc(1.53, a, z), 0, .08, [red, sky, jade][i], sector)
        prism(arc(1.32, a, z)+arc(1.29, z, a), .08, .007, cream, sector)
        angles.append(sector)

    def update(t):
        for i, (x, y) in enumerate(points):
            # Slide the bottom corners along opposite sides so their arcs never cross.
            if i == 2:
                u = v = step(t, .51, .95)
                angles[i].rotation_euler.z = step(v, .31, .58)*pi
            elif i == 0:
                u, v = step(t, .18, .38), step(t, .03, .22)
            else:
                u, v = step(t, .05, .25), step(t, .38, .57)
            angles[i].location = (x*(1-u), y*(1-v)-2.05*v, .09+.35*sin((u+v)*pi/2))
    return update


def cylinder():
    camera(width=8.4, eye=(0, -14, 6))
    layers = []
    for x in (-1.94, 1.94):
        disk(x, 0, -1.45, 1.55, .21, walnut)
        disk(x, 0, -1.24, 1.45, .04, "#ecb65e")
        for i in range(4):
            disk(x, 0, -1.2+i*.35, 1.32, .35, [sky, "#73b9c2"][i%2])
    for i in range(4):
        layers.append(disk(1.94, 0, -.175, 1.32, .35, [gold, "#f6bc5b"][i%2]))

    def update(t):
        for i, layer in enumerate(layers):
            p = step(t, .14*i, .48+.14*i)
            layer.scale = (p, p, p)
            layer.location.z = .2+.35*i + .175*p + .24*sin(pi*p)
    return update


def stack():
    camera(width=8.9, eye=(0, -16, 6))
    for x in (-1.91, 1.91):
        disk(x, 0, -1.6, 1.69, .24, walnut)
        disk(x, 0, -1.36, 1.65, .055, "#ecb65e")
    for i, color in enumerate((sky, gold, jade, red)):
        plate = group((-1.91, 0, -1.30+.48*i))
        # Revolve a shallow bowl profile with a thin ivory rim.
        profile = [(.001,0), (.84,0), (.93,.035), (1.42,.33), (1.47,.405),
                   (1.45,.46), (1.39,.46), (.92,.17), (.70,.132), (.001,.132)]
        n, m = 80, len(profile)
        mesh = b.data.meshes.new("porcelain")
        mesh.from_pydata([(r*cos(j*2*pi/n), r*sin(j*2*pi/n), z) for j in range(n) for r,z in profile], [],
                          [(q, (q+m)%(m*n), (q+m)%(m*n)+1, q+1)
                           for q in range(m*n) if q%m != m-1])
        obj = b.data.objects.new("plate", mesh)
        s.collection.objects.link(obj)
        obj.parent = plate
        mesh.materials.append(mat(color))
        mesh.materials.append(mat(cream))
        for poly in mesh.polygons:
            poly.use_smooth = True
            poly.material_index = int(poly.index%(m-1) == 5)

    def update(t):
        p = step(t, .07, .42) - step(t, .56, .93)
        lift = step(t, 0, .20) - step(t, .79, .99)
        plate.location = (1.91-3.82*p, 0, -1.30+1.44*lift+1.07*sin(p*pi))
    return update


def queue():
    camera(width=10.3, eye=(2, -16, 4))
    box((0, 0, -1.68), (8.7, 2.1, .26), "#b37c49", .13)
    box((-3.25, 0, -.88), (1.92, 1.87, 1.36), "#459989")
    box((-3.25, 0, -.13), (2.13, 2.04, .18), cream)
    for x in (-4.12, -2.38):
        rod((x,.8,-.1),(x,.8,1.72),.065,walnut)
    for i in range(7):
        stripe = red if i%2 else cream
        roof = box((-4.18+.31*i,0,1.72), (.31,2,.14), stripe, .024)
        roof.rotation_euler.x = .19
        box((-4.18+.31*i,-.95,1.44), (.31,.14,.34), stripe, .056)
    for j in range(3):
        ball((-3.86+j*.6, -.19, .08), .28, ["#e28483", "#623222", gold][j])
    children = []
    for i, color in enumerate((red, gold, sky)):
        child = group()
        children.append(child)
        for y in (-.19, .19):
            disk(0,y,-1.46,.125,.68,ink,child)
            box((-.067,y,-1.47),(.39,.24,.16),walnut,.07,child)
        ball((0,0,-.67),.46,color,child).scale = (.84,.9,1.25)
        box((.34,0,-.64),(.30,.82,.78),walnut,.13,child)
        box((.34,0,-.56),(.31,.84,.14),cream,.045,child)
        ball((-.07,-.39,-.8),.135,"#e59e64",child)
        ball((0,0,.21),.54,"#f0b078",child)
        for y in (-.28,.28):
            ball((-.427,y,.21),.07,ink,child)
        ball((-.22,0,.55),.56,color,child).scale = (1.05,1,.11)
        ball((0,0,.54),.54,color,child).scale.z = .60
        ball((0,0,.88),.08,gold,child)
    treat = group()
    b.ops.mesh.primitive_cone_add(vertices=32, radius1=.03, radius2=.18, depth=.46)
    finish((0,0,0), "#ffbd68", treat)
    ball((0,0,.25),.21,"#ff838b",treat)
    ball((0,0,.47),.085,red,treat)
    rod((-.06,-.37,-.75),(-.48,-.45,-.53),.094,red,children[0])
    ball((-.48,-.45,-.53),.13,"#f3b47d",children[0])

    def update(t):
        for i, child in enumerate(children):
            p = step(t, i*.12, .46+i*.12)
            child.location = (.25+i*1.74-1.64*p,0,.065*sin(4*pi*p)**2)
        p = step(t,.46,.91)
        reach = -.7-.18*step(p,0,.45)+.43*step(p,.90,1)
        treat.location = (-2.72+.85*step(p,0,.76),reach,.19-.65*step(p,.65,1)+.32*sin(pi*p))
    return update


def bubble_sort():
    camera(width=9.1, eye=(0, -16, 5))
    order = [2,5,1,4,3]
    blocks = {}
    box((0,0,-1.68),(7.85,2.2,.32),walnut,.14)
    for i, height in enumerate(order):
        block = group()
        blocks[height] = block
        h = .50+.57*height
        box((0,0,h/2),(1.15,.82,h),[sky,jade,red,gold,"#7d469e"][height-1],.09,block)
        number(block, height, (0,-.42,h-.55), .88)
    guide = box((0,-1,-1.63),(2.95,.3,.18),cream)

    def update(t):
        n = min(3,int(t*4))
        p = t*4-n
        guide.location.x = -2.25+1.5*(n-1+step(p,0,.25) if n else 0)
        for i, height in enumerate(order):
            k = 0
            if height == 5:
                k = sum(step(t*4,j+.25,j+.95) for j in (1,2,3))
            elif i>1:
                k = -step(t*4,i-1+.25,i-1+.95)
            blocks[height].location = ((i-2+k)*1.5, (.67 if height==5 else -.67)*min(1,4*abs(sin(pi*k))), -1.5)
    return update


def binary_search():
    camera(width=10.3, eye=(0, -16, 4))
    box((0,0,-1.77),(9.2,2.9,.33),walnut,.12)
    books = []
    for i, value in enumerate([1,4,7,8,12,15,19]):
        cover = group()
        books.append(cover)
        color = [red,jade,sky,"#885369","#167873",red,"#8d572a"][i]
        box((0,0,1.39),(.90,1.88,2.69),cream,.03,cover)
        for x in [-.49,.49]:
            box((x,0,1.4),(.085,2,2.8),color,.03,cover)
        box((0,-.956,1.4),(1.04,.17,2.8),color,.065,cover)
        number(cover, value, (0,-1.05,1.76), .72)
        for z in (.23,.33,1.2,2.31,2.43):
            box((0,-1.05,z),(1.02,.024,.045),gold,.01,cover)

    def update(t):
        for i, book in enumerate(books):
            p = sum(step(t,start,start+.11) - step(t,start+.21,start+.32)
                    for j,start in [(3,.04),(5,.38)] if i==j)
            if i == 4:
                p = step(t,.73,.94)
            discard = step(t, .25, .36) if i < 4 else step(t, .60, .71) if i > 4 else 0
            book.location = ((i-3)*1.23, .13-.29*p+.39*discard, -1.59+.99*p)
            book.scale.z = 1-.22*discard
    return update


scenes = {"cube-net": cube_net, "equal-parts": equal_parts, "triangle-sum": triangle_sum,
          "cylinder": cylinder, "stack": stack, "queue": queue, "bubble-sort": bubble_sort,
          "binary-search": binary_search}
