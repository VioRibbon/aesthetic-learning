"""离线制作向日葵图集。请用 Blender 后台运行，在当前目录生成 64 帧 PNG。"""

import random
from itertools import combinations, product
from math import cos, pi, sin, sqrt
from math import radians as rad
from pathlib import Path

import bpy as b
import numpy as np
from mathutils import Vector as V
from mathutils.bvhtree import BVHTree

if not b.app.background:
    raise RuntimeError('请在独立的 Blender 后台进程中制作动画')
b.ops.wm.read_factory_settings(use_empty=True)
s = b.context.scene
s.render.engine = "CYCLES"
s.render.film_transparent = True
s.render.resolution_x = 448
s.render.resolution_y = 512
s.render.resolution_percentage = 100
s.render.fps = 25
s.frame_start = 1
s.frame_end = 64
s.render.use_persistent_data = True
s.render.image_settings.color_mode = "RGBA"
s.render.filepath = str(Path.cwd() / "sunny" / "f")
s.cycles.samples = 64
s.cycles.use_denoising = True
s.cycles.max_bounces = 4
s.view_settings.view_transform = "Khronos PBR Neutral"
s.view_settings.exposure = 0.24
s.world = b.data.worlds.new("Sky")
s.world.color = (0.76, 0.83, 0.88)
s.render.use_file_extension = True
b.ops.object.camera_add(location=(0, -16, 6))
s.camera = b.context.object
s.camera.data.type = "ORTHO"
s.camera.data.ortho_scale = 5.2
s.camera.rotation_euler = (V((0, 0, 2.32)) - s.camera.location).to_track_quat("-Z", "Y").to_euler()


def light(x, y, z, power, size, color):
    b.ops.object.light_add(type="AREA", location=(x, y, z))
    o = b.context.object
    o.data.energy = power
    o.data.shape = "DISK"
    o.data.size = size
    o.data.color = color
    o.rotation_euler = (V((0, 0, 2.5)) - o.location).to_track_quat("-Z", "Y").to_euler()


light(-4, -4, 7.5, 560, 4, (1, 0.86, 0.67))
light(3, 2, 6.8, 870, 3, (1, 0.83, 0.52))
light(3, -4, 3.4, 246, 4, (0.8, 0.91, 1))
light(-3, -3, 1.6, 99, 3, (0.94, 1, 0.79))


def mat(name, rgb, rough=0.56):
    m = b.data.materials.new(name)
    m.diffuse_color = (*rgb, 1)
    m.roughness = rough
    bsdf = m.node_tree.nodes.get("Principled BSDF")
    bsdf.inputs["Base Color"].default_value = (*rgb, 1)
    bsdf.inputs["Roughness"].default_value = rough
    return m


clay = mat("Fired clay", (0.61, 0.148, 0.057))
rim = mat("Pot rim", (0.79, 0.25, 0.083))
cream = mat("Glaze", (0.97, 0.74, 0.4))
soil = mat("Soil", (0.125, 0.051, 0.021))
green = mat("Stem", (0.135, 0.278, 0.037))
blade = [mat("leaf", c) for c in [(0.095, 0.371, 0.048), (0.109, 0.408, 0.046), (0.144, 0.409, 0.048)]]
vein = mat("Leaf veins", (0.32, 0.52, 0.091))
gold = [
    mat("ray", c)
    for c in [(0.85, 0.385, 0.001), (0.84, 0.176, 0.001), (0.89, 0.506, 0.002), (0.90, 0.282, 0.001)]
]
nuts = [
    mat("floret", c)
    for c in [
        (0.096, 0.031, 0.007),
        (0.16, 0.05, 0.008),
        (0.26, 0.084, 0.009),
        (0.57, 0.2, 0.01),
        (0.95, 0.4, 0.014),
    ]
]


def mesh(name, verts, faces, materials, indices=None, parent=None):
    m = b.data.meshes.new(name)
    m.from_pydata(verts, [], faces)
    for a in materials:
        m.materials.append(a)
    for i, p in enumerate(m.polygons):
        p.use_smooth = True
        if indices:
            p.material_index = indices[i]
    obj = b.data.objects.new(name, m)
    s.collection.objects.link(obj)
    obj.parent = parent
    return obj


def grid(n, m, base=0, closed=False):
    return [
        (a + j, a + k, a + m + k, a + m + j)
        for i in range(n - 1)
        for a in [base + i * m]
        for j in range(m if closed else m - 1)
        for k in [(j + 1) % m]
    ]


def revolve(name, rings, materials, idx):
    vs = [(r * cos(i * pi / 64), r * sin(i * pi / 64), z) for r, z in rings for i in range(128)]
    return mesh(name, vs, grid(len(rings), 128, closed=True), materials, [i for i in idx for _ in range(128)])


revolve(
    "Terracotta",
    [
        (0, 0.01),
        (0.58, 0.01),
        (0.61, 0.034),
        (0.634, 0.12),
        (0.716, 0.65),
        (0.719, 0.68),
        (0.735, 0.81),
        (0.756, 0.825),
        (0.8, 0.838),
        (0.812, 0.858),
        (0.818, 1.021),
        (0.811, 1.052),
        (0.783, 1.067),
        (0.726, 1.067),
        (0.71, 1.05),
        (0.702, 0.9),
        (0, 0.9),
    ],
    [clay, rim, cream],
    [0, 0, 0, 0, 2, 0, 0, 1, 1, 1, 1, 1, 1, 1, 0, 0],
)
revolve("Earth", [(0.71, 0.952), (0.66, 0.98), (0.38, 1.003), (0, 1.0)], [soil], [0, 0, 0])
bs = soil.node_tree.nodes.get("Principled BSDF").inputs["Base Color"]
for f, col in [(1, (0.22, 0.093, 0.032, 1)), (14, (0.046, 0.016, 0.005, 1))]:
    bs.default_value = col
    bs.keyframe_insert("default_value", frame=f)
rng = random.Random(22)


def scatter(name, grains, materials, parent=None):
    vs = []
    fs = []
    idx = []
    for x, y, z, r, h, c in grains:
        faces = grid(6, 8, len(vs), True)
        fs.extend(faces)
        idx.extend([c] * len(faces))
        for j in range(6):
            a = pi * (j / 5 - 0.5)
            for k in range(8):
                vs.append(
                    (x + r * cos(a) * cos(k * pi / 4), y + r * cos(a) * sin(k * pi / 4), z + h * sin(a))
                )
    mesh(name, vs, fs, materials, idx, parent)


scatter(
    "Topsoil",
    [
        (
            r * cos(i * 2.4),
            r * sin(i * 2.4),
            1 - r * r * 0.07,
            rng.uniform(0.016, 0.049),
            rng.uniform(0.01, 0.044),
            i % 2,
        )
        for i in range(212)
        for r in [0.67 * sqrt(i / 212)]
    ],
    [soil, nuts[0]],
)
head = b.data.objects.new("Flower head", None)
s.collection.objects.link(head)
vs = []
fs = []
idx = []
for n, offset, h, scale in [(23, 0, -0.046, 1), (19, 0.14, 0.02, 0.90), (16, 0.07, 0.085, 0.76)]:
    for i in range(n):
        a = i * 2 * pi / n + offset + rng.uniform(-0.004, 0.004)
        length = scale * rng.uniform(0.615, 0.715)
        curl = rng.uniform(-0.012, 0.012)
        c = rng.choice([0, 1, 2, 3] if scale == 1 else [0, 0, 2, 3])
        faces = grid(17, 11, len(vs))
        fs.extend(faces)
        idx.extend([c] * len(faces))
        for j in range(17):
            t = j / 16
            for k in range(11):
                u = (k - 5) / 5
                r = 0.347 + t * length - 0.008 * cos(6 * u) * t**8
                w = r * (pi / n) * 0.94 * (0.33 * (1 - t) + 0.81 * sin(pi * t**1.24) ** 0.68)
                side = u * w + 0.03 * r * t * sin(a * 4 + 3 * t)
                z = (
                    h
                    + 0.092 * sin(4.6 * (r - 0.347))
                    + 0.012 * sin(3 * t + a * 4) * t
                    + (0.024 * u * u - 0.005 * cos(u * 8)) * sin(pi * t)
                    + curl * t**3
                )
                vs.append((r * cos(a) - side * sin(a), r * sin(a) + side * cos(a), z))
mesh("Folded ray florets", vs, fs, gold, idx, head)
scatter("Disk", [(0, 0, 0.02, 0.482, 0.207, 0)], nuts, head)
grains = []
for i in range(625):
    a = i * 2.399963
    r = 0.463 * sqrt(i / 625)
    c = rng.choice([0, 1, 2]) if r < 0.397 else rng.choice([2, 3, 4])
    grains.append(
        (
            r * cos(a),
            r * sin(a),
            0.053 + 0.179 * sqrt(1 - (r / 0.485) ** 2),
            0.019,
            0.027 + rng.random() * 0.02,
            c,
        )
    )
scatter("Spiral florets", grains, nuts, head)


def ease(x):
    x = max(0, min(1, x))
    return x * x * (3 - 2 * x)


def recovery(p):
    return ease((p - 0.15) / 0.85)


def spine(p):
    a = recovery(p)
    base = V((0, 0, 0.95))
    vs = [base]
    for i in range(1, 51):
        t = i / 50
        theta = (2.05 - 0.65 * a) * t**6 + 0.057 * t
        vs.append(
            vs[-1] + 0.06 * V((sin(theta) * (0.44 - 0.32 * a), -sin(theta) * (0.898 + 0.094 * a), cos(theta)))
        )
    return vs


def tube(ps, r, r2):
    vs = []
    for i, p in enumerate(ps):
        d = (ps[min(i + 1, len(ps) - 1)] - ps[max(i - 1, 0)]).normalized()
        u = d.cross(V((0, 1, 0))).normalized()
        v = d.cross(u)
        for j in range(8):
            a = j * pi / 4
            vs.append(p + (r + (r2 - r) * i / (len(ps) - 1)) * (u * cos(a) + v * sin(a)))
    return vs


def flex(name, make, faces, materials, indices=None):
    obj = mesh(name, make(0), faces, materials, indices)
    obj.shape_key_add(name="Before")
    for step in range(1, 10):
        key = obj.shape_key_add(name="Lift " + str(step), from_mix=False)
        coords = make(step / 9)
        key.data.foreach_set("co", [c for pt in coords for c in pt])
        for j in range(step - 1, min(10, step + 2)):
            key.value = float(j == step)
            key.keyframe_insert("value", frame=1 + j * 7)
    for layer in obj.data.shape_keys.animation_data.action.layers:
        for strip in layer.strips:
            for bag in strip.channelbags:
                for curve in bag.fcurves:
                    for pt in curve.keyframe_points:
                        pt.interpolation = "LINEAR"
    return obj


flex("Stalk", lambda p: tube(spine(p), 0.075, 0.046), grid(51, 8, closed=True), [green])
for f in range(1, 65):
    p = (f - 1) / 63
    lift = ease((p - 0.23) / 0.76)
    head.rotation_euler = (rad(125 - 44 * lift), rad(1 + 2 * lift), rad(26 - 19 * lift))
    head.location = spine(p)[-1] + head.rotation_euler.to_matrix() @ V((0, 0, 0.15))
    head.keyframe_insert("location", frame=f)
    head.keyframe_insert("rotation_euler", frame=f)


def leaf(i, joint, azi, length, start, end):
    m = 17
    n = 37
    ang = rad(azi)
    D = V((cos(ang), sin(ang), 0))
    up = V((0, 0, 1))
    side = V((-sin(ang), cos(ang), 0))

    def make(p):
        lift = ease((p - 0.055 - 0.029 * i) / 0.74)
        C = spine(p)[joint]
        curve = [C]
        verts = []
        faces = []
        idx = []
        for j in range(n):
            t = j / (n - 1)
            u = max(0, (t - 0.24) / 0.76)
            bend = rad(
                start
                + (end - start) * lift
                - ((82 if i < 2 else 85) - (44 if i < 2 else 47) * lift) * ease((t - 0.16) / 0.7)
                - u * 14
            )
            tangent = D * cos(bend) + up * sin(bend)
            if j:
                C = C + tangent * (length / (n - 1))
                curve.append(C)
            N = up * cos(bend) - D * sin(bend)
            twist = -0.87 * cos(ang) + 0.13 * sin(5 * u + i)
            cross = side * cos(twist) + N * sin(twist)
            norm = N * cos(twist) - side * sin(twist)
            w = length * (0.286 if i < 2 else 0.253) * sin(pi * u**0.67) ** 0.73 * (1 + 0.04 * sin(50 * u))
            for k in range(m):
                v = (k - 8) / 8
                h = w * (0.07 * sin(pi * v) - 0.22 * abs(v) ** 1.45 + 0.048 * cos(28 * u + 2 * v) * v * v)
                verts.append(C + cross * (w * v) + norm * h - tangent * (w * 0.24 * (1 - u) * abs(v)))
        idx = [0] * len(grid(n, m))
        faces = grid(n, m)

        def veinpath(points, a, b):
            f = grid(len(points), 8, len(verts), True)
            verts.extend(tube(points, a, b))
            faces.extend(f)
            idx.extend([1] * len(f))

        veinpath(curve, 0.027, 0.002)
        for root in [10, 13, 16, 19, 22, 25]:
            for sign in [-1, 1]:
                pts = [verts[(root + j) * m + 8 + sign * round(j**0.87)] for j in range(8)]
                veinpath(pts, 0.006, 0.001)
        return verts, faces, idx

    _, fs, idx = make(0)
    flex("Leaf " + str(i), lambda p: make(p)[0], fs, [blade[i % 3], vein], idx)


for i, (joint, azi, length, start, end) in enumerate(
    [(12, 210, 1.50, 25, 36), (14, -30, 1.47, 24, 34), (23, 24, 1.88, 18, 37), (24, 160, 1.91, 15, 34)]
):
    leaf(i, joint, azi, length, start, end)


def check_pose(frame):
    s.frame_set(frame)
    dg = b.context.evaluated_depsgraph_get()
    petals = "Folded ray florets"
    leaves = [obj.name for obj in s.objects if obj.name.startswith("Leaf ")]
    obstacles = [petals, "Terracotta", "Disk", "Spiral florets"]
    trees = {}
    for name in leaves + obstacles + ["Stalk"]:
        obj = s.objects[name].evaluated_get(dg)
        verts = [obj.matrix_world @ v.co for v in obj.data.vertices]
        trees[name] = BVHTree.FromPolygons(verts, [p.vertices[:] for p in obj.data.polygons])
    # 叶柄与茎、花瓣与花盘是正常连接。
    for a, c in [*combinations(leaves, 2), *product(leaves, obstacles), ("Stalk", petals)]:
        if trees[a].overlap(trees[c]):
            raise ValueError(f"第 {frame} 帧 {a} 穿过 {c}，请调整叶序、长度或花盘倾角")
    # 花瓣共用刚体变换，每片 16 × 10 个面。
    if frame == 1 and any(a // 160 != c // 160 for a, c in trees[petals].overlap(trees[petals])):
        raise ValueError("花瓣穿插，请调整花瓣宽度或层间距")


for frame_number in range(1, 65):
    check_pose(frame_number)

s.frame_set(1)
b.ops.render.render(animation=True)
for f in range(1, 65):
    image = b.data.images.load(s.render.frame_path(frame=f))
    pixels = np.empty(len(image.pixels), dtype=np.float32)
    image.pixels.foreach_get(pixels)
    # Blender 读入 PNG 后为线性 RGB，只取不透明的绿色像素。
    r, g, blue, a = pixels.reshape(-1, 4).T
    leaves = (g > r * 1.25) & (g > blue * 1.3) & (a > 0.95)
    if not np.any(leaves) or np.median((0.2126 * r + 0.7152 * g + 0.0722 * blue)[leaves]) < 0.16:
        raise ValueError(f"第 {f} 帧叶片过暗，请检查补光与曝光")
    b.data.images.remove(image)
