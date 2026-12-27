"""在空目录用 Blender 后台运行。参数为分组、preview 或 final、可选的书页编号。"""
import sys
from math import *
from pathlib import Path

import bpy as b
from mathutils import Vector as V


def camera(width=10, eye=(0, -16, 6), target=(0, 0, 0)):
    s.camera.location = eye
    s.camera.rotation_euler = (V(target) - V(eye)).to_track_quat("-Z", "Y").to_euler()
    s.camera.data.type = "ORTHO"
    s.camera.data.ortho_scale = width
    return s.camera


def mat(color):
    if not isinstance(color, str):
        return color
    if color in b.data.materials:
        return b.data.materials[color]
    m = b.data.materials.new(color)
    m.use_nodes = True
    shader = m.node_tree.nodes.get("Principled BSDF")
    shader.inputs["Base Color"].default_value = [pow(x/255, 2.2) for x in bytes.fromhex(color.strip("#"))] + [1]
    shader.inputs["Roughness"].default_value = .32
    return m


def group(loc=(0, 0, 0), parent=None):
    obj = b.data.objects.new("Pivot", None)
    s.collection.objects.link(obj)
    obj.parent, obj.location = parent, loc
    return obj


def finish(loc, color, parent):
    o = b.context.object
    o.parent, o.location = parent, loc
    o.data.materials.append(mat(color))
    return o


def box(loc, size, color, bevel=.06, parent=None):
    b.ops.mesh.primitive_cube_add(size=1)
    o = finish(loc, color, parent)
    for v in o.data.vertices:
        v.co = [a*d for a, d in zip(v.co, size)]
    if bevel:
        edge = o.modifiers.new("Rounded", "BEVEL")
        edge.width, edge.segments, edge.harden_normals = bevel, 4, True
        o.modifiers.new("Normals", "WEIGHTED_NORMAL")
    return o


def ball(loc, r, color, parent=None):
    b.ops.mesh.primitive_uv_sphere_add(segments=48, ring_count=32, radius=r)
    o = finish(loc, color, parent)
    for face in o.data.polygons:
        face.use_smooth = True
    return o


def rod(a, b_, r, color, parent=None):
    a, end = V(a), V(b_)
    b.ops.mesh.primitive_cylinder_add(vertices=64, radius=r, depth=(end-a).length)
    o = finish((a+end)/2, color, parent)
    o.rotation_euler = (end-a).to_track_quat("Z", "Y").to_euler()
    for face in o.data.polygons:
        face.use_smooth = len(face.vertices) == 4
    edge = o.modifiers.new("Rim", "BEVEL")
    edge.width, edge.segments = min(r*.1, .025), 3
    return o


def setup():
    global s
    b.ops.wm.read_factory_settings(use_empty=True)
    s = b.context.scene
    s.render.engine = "CYCLES"
    s.render.film_transparent = True
    s.render.resolution_x, s.render.resolution_y = 640, 400
    s.render.resolution_percentage = 100
    s.render.use_persistent_data = True
    s.render.image_settings.color_mode = "RGBA"
    s.cycles.samples = 20 if final else 6
    s.cycles.max_bounces = 3
    s.cycles.use_denoising = True
    s.view_settings.view_transform = "Khronos PBR Neutral"
    s.world = b.data.worlds.new("Sky")
    s.world.color = (.57, .61, .67)
    b.ops.object.camera_add()
    s.camera = b.context.object
    camera()
    for loc, energy, size in [((-5,-6,8), 1050, 5), ((4,3,6), 920, 4)]:
        b.ops.object.light_add(type="AREA", location=loc)
        lamp = b.context.object
        lamp.rotation_euler = (-V(loc)).to_track_quat("-Z", "Y").to_euler()
        lamp.data.energy, lamp.data.size = energy, size


if not b.app.background:
    raise RuntimeError("请使用独立的 Blender 后台进程")
module, mode, *ids = sys.argv[sys.argv.index("--")+1:]
final = mode == "final"
source = Path(__file__).with_name(module + ".py")
exec(compile(source.read_text(encoding="utf8"), str(source), "exec"))
for slug in ids or scenes:
    setup()
    animate = scenes[slug]()
    folder = Path.cwd() / ("models" if final else "previews") / slug
    folder.mkdir(parents=True, exist_ok=True)
    for i in (range(48) if final else (0, 24, 47)):
        animate(i/47)
        s.render.filepath = str(folder / f"{i+1:04}.png")
        b.ops.render.render(write_still=True)
