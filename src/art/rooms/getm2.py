import json,os,subprocess as sp
from concurrent.futures import ThreadPoolExecutor as TP
UA=['curl','-sf','-m','90','-A','kalyam-app/1.0']
def one(a):
    u,o=a
    os.makedirs(os.path.dirname(o),exist_ok=True)
    return 0 if os.path.exists(o) else sp.call(UA+[u,'-o',o])
def meta(n):
    p=f'raw/{n}.json'
    if not os.path.exists(p):sp.call(UA+[f'https://api.polyhaven.com/files/{n}','-o',p])
    return json.load(open(p))
MD='lemon yellow_onion hamburger_buns food_apple_01 bananas food_pomegranate_01 food_pears_asian_01 carrot_cake wicker_basket_01 brass_pan_01 jug_01 vintage_electric_kettle wooden_cutting_board vintage_grandfather_clock_01 decorative_book_set_01 ArmChair_01 magnifying_glass_01 Chandelier_01 SchoolDesk_01 SchoolChair_01 metal_office_desk stationery_supplies side_table_tall_01 pachira_aquatica_01 modern_arm_chair_01 fancy_picture_frame_01 hanging_industrial_lamp gothic_coffee_table small_wooden_table_01 wooden_bowl_02 clipboard metal_jug ceramic_vase_01 projector_screen'.split()
TX='interior_tiles long_white_tiles terrazzo_tiles marble_01 diagonal_parquet rectangular_parquet dark_wood plank_flooring_02 linoleum_brown leather_white brown_leather oak_veneer_01 white_oak_veneer rosewood_veneer1 square_tiles_02 floor_tiles_06 white_planks_clean fabric_leather_01 kitchen_wood'.split()
with TP(8) as ex:
    J=[]
    for n,g in zip(MD,ex.map(meta,MD)):
        try:g=g['gltf']['1k']['gltf']
        except Exception:print('нет gltf',n);continue
        J.append((g['url'],f'm/{n}/{n}.gltf'));J+=[(v['url'],f'm/{n}/{k}') for k,v in g['include'].items()]
    for n,d in zip(TX,ex.map(meta,TX)):
        for k in('Diffuse','col_01','nor_gl'):
            if k in d and '1k' in d[k]:J.append((d[k]['1k']['jpg']['url'],f't/{n}_{"diff" if k!="nor_gl" else k}.jpg'))
    print(sum(x!=0 for x in ex.map(one,J)),'не скачано из',len(J))
