import json,os,sys,subprocess as sp
P=[]
def dl(u,o):
    os.makedirs(os.path.dirname(o),exist_ok=True)
    if not os.path.exists(o):P.append(sp.Popen(['curl','-sf','-m','80','-A','kalyam-app/1.0',u,'-o',o]))
for n in 'wooden_table_02 dining_chair_02 wall_clock potted_plant_04 modern_ceiling_lamp_01 desk_lamp_arm_01 book_encyclopedia_set_01 alarm_clock_01'.split():
    g=json.load(open(f'raw/{n}.json'))['gltf']['1k']['gltf'];dl(g['url'],f'm/{n}/{n}.gltf')
    for k,v in g['include'].items():dl(v['url'],f'm/{n}/{k}')
for n in 'herringbone_parquet walnut_veneer oak_veneer_01 quatrefoil_jacquard_fabric velour_velvet painted_plaster_wall fabric_pattern_05 denim_fabric'.split():
    d=json.load(open(f'raw/{n}.json'))
    for k in('Diffuse','col_01','nor_gl','Rough'):
        if k in d and '1k' in d[k]:dl(d[k]['1k']['jpg']['url'],f't/{n}_{"diff" if k in("Diffuse","col_01") else k}.jpg')
for n in('rooitou_park','kloofendal_48d_partly_cloudy_puresky','garden_nook','suburban_garden','limpopo_golf_course'):dl(f'https://dl.polyhaven.org/file/ph-assets/HDRIs/extra/Tonemapped%20JPG/{n}.jpg',f'h/{n}.jpg')
print(sum(p.wait()!=0 for p in P),'не скачано из',len(P))
