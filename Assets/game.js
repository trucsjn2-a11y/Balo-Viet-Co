(() => {
'use strict';
const $ = id => document.getElementById(id);
const STORE_KEY = 'tuiCanKhon_giangho_v045'; // Keep existing saves compatible.
const LEGACY_STORE_KEY = 'tuiCanKhon_giangho_v03';
const SHAPES = {
 dot:[[0,0]], v2:[[0,0],[0,1]], h2:[[0,0],[1,0]], v3:[[0,0],[0,1],[0,2]], h3:[[0,0],[1,0],[2,0]],
 l3:[[0,0],[1,0],[1,1]], sq:[[0,0],[1,0],[0,1],[1,1]], t4:[[0,0],[1,0],[2,0],[1,1]],
 l4:[[0,0],[0,1],[0,2],[1,2]], z4:[[0,0],[1,0],[1,1],[2,1]], p4:[[0,0],[0,1],[1,1],[2,1]],
 big:[[0,0],[1,0],[0,1],[1,1],[2,1]], v4:[[0,0],[0,1],[0,2],[0,3]]
};
const ITEMS = [
{id:'feng_sword',name:'Kiếm Gió',cat:'sword',shape:'v2',rarity:'common',tone:'#7da99a',icon:'⚔',desc:'Kiếm mỏng như gió, xuất chiêu nhanh và tụ thể lực.',stats:{qi:2},element:'wood'},
{id:'blood_blade',name:'Đao Đỏ',cat:'sword',shape:'v2',rarity:'rare',tone:'#a95f55',icon:'⚔',desc:'Lưỡi đao hút sát khí, mỗi nhát chém hút lại 25% máu.',stats:{},element:'fire'},
{id:'thunder_sword',name:'Kiếm Sấm',cat:'sword',shape:'v2',rarity:'rare',tone:'#8d9fc2',icon:'⚔',desc:'Lôi văn tăng chí mạng, chém ra lôi kiếm có thể ngắt chiêu.',stats:{crit:.09},element:'lightning'},
{id:'ancient_sword',name:'Gươm Trừ Yêu',cat:'sword',shape:'v2',rarity:'epic',tone:'#c6a86b',icon:'⚔',desc:'Cổ kiếm nặng, chuyên chém yêu tà với đòn xuyên 65% phòng ngự.',stats:{def:1},element:'metal'},
{id:'qi_pill',name:'Cao Gừng',cat:'pill',shape:'dot',rarity:'common',tone:'#86a98c',icon:'✦',desc:'Tự hồi máu khi máu dưới hoặc bằng 72%, một lần mỗi trận.',stats:{heal:18,qi:1}},
{id:'spring_pill',name:'Thuốc Hồi Sức',cat:'pill',shape:'dot',rarity:'rare',tone:'#75ad87',icon:'✦',desc:'Tự hồi máu khi máu dưới hoặc bằng 72%, một lần mỗi trận.',stats:{heal:31}},
{id:'burst_pill',name:'Rượu Nếp',cat:'pill',shape:'dot',rarity:'rare',tone:'#b57b55',icon:'✦',desc:'Kích phát tiềm năng, tăng công kích.',stats:{atk:5,crit:.03}},
{id:'fire_talisman',name:'Bùa Lửa',cat:'talisman',shape:'v2',rarity:'common',tone:'#c27a4e',icon:'✦',desc:'Thi triển hỏa thuật mỗi 3 giây, tiêu hao 2 thể lực, gây thiêu đốt.',stats:{burst:5},element:'fire'},
{id:'thunder_talisman',name:'Bùa Sét',cat:'talisman',shape:'v2',rarity:'rare',tone:'#8f9fc8',icon:'✦',desc:'Thiên lôi mỗi 4 giây, tiêu hao 3 thể lực, ngắt chiêu đối thủ.',stats:{burst:8},element:'lightning'},
{id:'diamond_talisman',name:'Bùa Hộ Thân',cat:'talisman',shape:'dot',rarity:'rare',tone:'#b69b6d',icon:'✦',desc:'Hộ thể phù, tăng phòng ngự.',stats:{def:4,hp:7},element:'metal'},
{id:'wood_armor',name:'Giáp Gỗ',cat:'armor',shape:'sq',rarity:'common',tone:'#6f9b79',icon:'◈',desc:'Giáp gỗ linh mộc, bền bỉ và nhẹ.',stats:{def:5,hp:24},element:'wood'},
{id:'iron_armor',name:'Giáp Sắt',cat:'armor',shape:'sq',rarity:'rare',tone:'#87928a',icon:'◈',desc:'Thiết giáp nặng, chống chịu tốt.',stats:{def:8,hp:23},element:'metal'},
{id:'cloud_robe',name:'Áo Mây',cat:'armor',shape:'l3',rarity:'epic',tone:'#8a9cb3',icon:'✦',desc:'Áo choàng lướt mây, tăng phòng ngự và chí mạng.',stats:{def:4,crit:.10,hp:14},element:'water'},
{id:'gather_jade',name:'Ngọc Suối',cat:'jade',shape:'dot',rarity:'common',tone:'#74b7a0',icon:'◆',desc:'Ngọc bội giữ sức, tăng thể lực.',stats:{qi:4},element:'wood'},
{id:'five_orb',name:'Chuỗi Ngũ Sắc',cat:'jade',shape:'dot',rarity:'epic',tone:'#c4a66c',icon:'✦',desc:'Linh châu cân bằng ngũ hành, tăng nhiều thuộc tính.',stats:{qi:5,atk:3,def:2}},
{id:'cold_pendant',name:'Ngọc Băng',cat:'jade',shape:'dot',rarity:'rare',tone:'#7eabbc',icon:'◆',desc:'Hàn ngọc bảo hộ tâm mạch.',stats:{def:2,hp:10},element:'water'},
{id:'gold_cauldron',name:'Lò Vàng',cat:'cauldron',shape:'sq',rarity:'epic',tone:'#b99a60',icon:'✦',desc:'Lò thuốc cộng hưởng với thuốc, tăng hồi phục.',stats:{heal:7,qi:2}},
{id:'bronze_cauldron',name:'Nồi Đồng',cat:'cauldron',shape:'sq',rarity:'rare',tone:'#8e9b78',icon:'✦',desc:'Vạc cổ, tích tụ thể lực.',stats:{heal:4,qi:4}},
{id:'gather_formation',name:'Mâm Tế',cat:'formation',shape:'t4',rarity:'rare',tone:'#79a9a4',icon:'✦',desc:'Trận bàn giữ sức, tạo khiên và tăng hiệu quả linh ngọc đặt cạnh.',stats:{qi:9,def:3}},
{id:'seven_star',name:'Đồ Hình Sao Bắc Đẩu',cat:'formation',shape:'z4',rarity:'epic',tone:'#a99ac6',icon:'✦',desc:'Trận đồ cổ tụ thể lực và giáng thất tinh xuyên thủ.',stats:{qi:5}},
{id:'blue_bird',name:'Chim Xanh',cat:'beast',shape:'dot',rarity:'rare',tone:'#77aab4',icon:'♞',desc:'Linh điểu trợ chiến, mổ kích định kỳ và tăng kích phát kỹ năng.',stats:{burst:2},element:'wind'},
{id:'fire_fox',name:'Cáo Lửa',cat:'beast',shape:'dot',rarity:'epic',tone:'#c27d58',icon:'♞',desc:'Trứng linh hồ phun hỏa thiêu đốt, tăng chí mạng và kích phát.',stats:{crit:.04,burst:2},element:'fire'},
{id:'turtle_shell',name:'Mai Rùa',cat:'beast',shape:'dot',rarity:'rare',tone:'#668f83',icon:'♞',desc:'Thú thiêng hộ thể, tăng sức chống chịu.',stats:{def:5,hp:15},element:'water'},
{id:'purple_ring',name:'Nhẫn Ngọc Tím',cat:'ring',shape:'dot',rarity:'rare',tone:'#a28bc2',icon:'✦',desc:'Nhẫn ngọc tăng xác suất chí mạng.',stats:{crit:.11,qi:1}},
{id:'blood_ring',name:'Nhẫn Son',cat:'ring',shape:'dot',rarity:'common',tone:'#a95d5d',icon:'✦',desc:'Huyết tinh tăng công kích và máu.',stats:{atk:3,hp:6}},
{id:'sword_manual',name:'Thế Gươm',cat:'scroll',shape:'dot',rarity:'rare',tone:'#b49a6b',icon:'▤',desc:'Sách dạy múa gươm, cộng hưởng mạnh với kiếm và tụ thể lực.',stats:{qi:2}},
{id:'ice_manual',name:'Thế Băng',cat:'scroll',shape:'dot',rarity:'epic',tone:'#82aabd',icon:'▤',desc:'Sách võ hàn băng, tăng phòng ngự và thể lực.',stats:{def:3,qi:4},element:'water'},
{id:'qi_manual',name:'Bài Tập Thở',cat:'scroll',shape:'dot',rarity:'common',tone:'#9aab81',icon:'▤',desc:'Luyện thở sâu, tăng thể lực tích lũy.',stats:{qi:6}},
{id:'low_stone',name:'Xâu Tiền Nhỏ',cat:'stone',shape:'dot',rarity:'common',tone:'#78a99c',icon:'✦',desc:'Đồng có thể bán hoặc tích trữ.',stats:{gold:5}},
{id:'mid_stone',name:'Xâu Tiền Lớn',cat:'stone',shape:'dot',rarity:'rare',tone:'#7da6c0',icon:'✦',desc:'Đồng tinh thuần, giá trị cao.',stats:{gold:12}},
{id:'secret_scroll',name:'Mảnh Bản Đồ',cat:'scroll',shape:'dot',rarity:'rare',tone:'#b69b72',icon:'▤',desc:'Mảnh tàn quyển ghi lại một chiêu thức thất truyền.',stats:{qi:3}},
{id:'earth_seal',name:'Ấn Đất',cat:'formation',shape:'l4',rarity:'rare',tone:'#b38a4c',icon:'✦',desc:'Pháp ấn hệ Thổ dựng khiên dày và điều hòa thể lực ngũ hành.',stats:{def:4,hp:18,qi:3},element:'earth'},
{id:'mountain_cauldron',name:'Đỉnh Núi',cat:'cauldron',shape:'p4',rarity:'rare',tone:'#9c7340',icon:'✦',desc:'Vạc hệ Thổ nặng tựa núi non, vừa dưỡng dược vừa hộ thể.',stats:{def:3,heal:6,hp:14},element:'earth'},
{id:'earth_blade',name:'Gươm Xẻ Núi',cat:'sword',shape:'v3',rarity:'epic',tone:'#c4974e',icon:'⚔',desc:'Trọng kiếm hệ Thổ chiếm ba ô dọc, chém mạnh đồng thời dựng khiên.',stats:{def:3,hp:12},element:'earth'},
{id:'haste_bell',name:'Chuông Đồng',cat:'formation',shape:'h2',rarity:'epic',tone:'#d4b26a',icon:'♫',desc:'Cổ chung hệ Kim rung mỗi 4 giây, rút ngắn 1 giây hồi chiêu cho mọi trang bị đặt sát cạnh.',stats:{qi:3,def:2},element:'metal'},
{id:'shield_hammer',name:'Búa Phá Giáp',cat:'sword',shape:'l3',rarity:'epic',tone:'#b5894b',icon:'✦',desc:'Trọng chùy hệ Thổ chuyển 80% khiên hiện có thành sát thương đòn đánh.',stats:{def:4,hp:14},element:'earth'},
{id:'venom_gourd',name:'Bầu Độc',cat:'cauldron',shape:'v2',rarity:'rare',tone:'#6aa46e',icon:'☠',desc:'Hồ lô hệ Mộc gieo độc cộng dồn xuyên thủ lên đối thủ mỗi 3 giây.',stats:{heal:4,qi:2},element:'wood'},
{id:'cursed_mirror',name:'Gương Máu',cat:'jade',shape:'dot',rarity:'epic',tone:'#b84c4c',icon:'✦',desc:'Trang bị bị nguyền: tăng mạnh chí mạng và kích phát, nhưng đầu trận tự hiến 10% HP đổi lấy +4 thể lực.',stats:{crit:.18,burst:12},element:'fire'},
{id:'mythic_thunder_sword',name:'Gươm Thiên Lôi',cat:'sword',shape:'v2',rarity:'mythic',tone:'#70b7ff',icon:'ϟ',desc:'Báu vật ghép đồ hệ Lôi: xuất chiêu cực nhanh, xuyên 50% thủ và ngắt chiêu đối thủ.',stats:{crit:.16},element:'lightning'},
{id:'mythic_blood_blade',name:'Đao Lửa Thiêng',cat:'sword',shape:'v2',rarity:'mythic',tone:'#d64b3a',icon:'♥',desc:'Báu vật ghép đồ hệ Hỏa: hút 35% máu gây ra và thiêu đốt đối thủ liên tục.',stats:{crit:.08,burst:10},element:'fire'},
{id:'mythic_alchemy_cauldron',name:'Vạc Trăm Thuốc',cat:'cauldron',shape:'sq',rarity:'mythic',tone:'#58b878',icon:'✦',desc:'Báu vật ghép đồ hệ Mộc: vừa đại hồi máu vừa gieo 5 tầng độc xuyên thủ mỗi 3 giây.',stats:{heal:12,hp:28,qi:4},element:'wood'},
{id:'mythic_mountain_hammer',name:'Chùy Thần Núi',cat:'sword',shape:'l3',rarity:'mythic',tone:'#d6a04a',icon:'▲',desc:'Báu vật ghép đồ hệ Thổ: dựng khiên dày rồi chuyển 100% khiên thành sát thương nghiền nát.',stats:{def:7,hp:30},element:'earth'},
{id:'mythic_frost_robe',name:'Áo Trăng Bạc',cat:'armor',shape:'l3',rarity:'mythic',tone:'#72c8e8',icon:'☾',desc:'Báu vật ghép đồ hệ Thủy: tiên y hộ thể mạnh mẽ, liên tục tạo khiên và đóng băng ngắt chiêu địch.',stats:{def:8,hp:36,crit:.16},element:'water'},
{id:'mythic_star_array',name:'Trận Sao Trời',cat:'formation',shape:'z4',rarity:'mythic',tone:'#b591ff',icon:'✦',desc:'Báu vật ghép đồ hệ Kim: giáng tinh đấu xuyên thủ đồng thời rút ngắn 1 giây hồi chiêu cho trang bị cạnh bên.',stats:{qi:10,crit:.10},element:'metal'},
{id:'jade_flute',name:'Sáo Ngọc',cat:'scroll',shape:'v2',rarity:'rare',tone:'#6ea89c',icon:'✦',desc:'Ngọc tiêu cổ hệ Phong: thổi khúc dẫn linh hồi 2 thể lực và rút ngắn 1 giây hồi chiêu cho trang bị đặt sát cạnh.',stats:{qi:3},element:'wind'},
{id:'soul_lantern',name:'Đèn Gọi Hồn',cat:'jade',shape:'dot',rarity:'rare',tone:'#7e9ab5',icon:'☼',desc:'Linh đăng hệ Thủy: phát u hỏa tấn công kèm gieo 2 tầng độc mỗi 3 giây.',stats:{qi:2,hp:8},element:'water'},
{id:'iron_fan',name:'Quạt Sắt',cat:'sword',shape:'h2',rarity:'rare',tone:'#8fa49e',icon:'✦',desc:'Thiết phiến nằm ngang 2×1: vừa quạt kiếm khí vừa dựng 7 khiên mỗi 3 giây.',stats:{def:3,crit:.06},element:'metal'},
{id:'spirit_boots',name:'Hài Mây',cat:'armor',shape:'h2',rarity:'rare',tone:'#7d9c8e',icon:'✦',desc:'Linh hài nằm ngang 2×1: tự tạo 6 khiên và hồi 2 thể lực miễn phí mỗi 4 giây.',stats:{def:3,hp:16,crit:.08,qi:3},element:'wind'},
{id:'lotus_mirror',name:'Gương Sen',cat:'formation',shape:'sq',rarity:'epic',tone:'#7aa892',icon:'✦',desc:'Cổ kính hoa sen hệ Mộc: mỗi 4 giây đồng thời hồi 12 HP và dựng 10 khiên.',stats:{heal:5,def:3,hp:18},element:'wood'},
{id:'dragon_spear',name:'Giáo Rồng',cat:'sword',shape:'v3',rarity:'epic',tone:'#6d9e8a',icon:'✦',desc:'Trường thương đầu rồng chiếm 3 ô dọc: đòn đâm mạnh xuyên 55% phòng ngự đối thủ.',stats:{crit:.08},element:'metal'},
{id:'ruby_gem',name:'Đá Lửa',cat:'jade',shape:'dot',rarity:'common',tone:'#c96045',icon:'♨',desc:'Linh châu 1×1 hệ Hỏa: tăng công & kích phát. Có thể dùng để ghép đồ.',stats:{atk:2,burst:5},element:'fire'},
{id:'amber_gem',name:'Đá Sấm',cat:'jade',shape:'dot',rarity:'common',tone:'#7da8e0',icon:'ϟ',desc:'Linh châu 1×1 hệ Lôi: tăng chí mạng & thể lực. Có thể dùng để ghép đồ.',stats:{crit:.06,qi:2},element:'lightning'},
{id:'venom_gem',name:'Đá Độc',cat:'jade',shape:'dot',rarity:'common',tone:'#5da66b',icon:'☠',desc:'Linh châu 1×1 hệ Mộc: tự gieo 2 tầng độc mỗi 4 giây. Có thể dùng để ghép đồ.',stats:{hp:10,qi:1},element:'wood'},
{id:'frost_gem',name:'Đá Băng',cat:'jade',shape:'dot',rarity:'common',tone:'#70bdd4',icon:'❄',desc:'Linh châu 1×1 hệ Thủy: tự dựng 5 khiên mỗi 5 giây. Có thể dùng để ghép đồ.',stats:{def:2,hp:10},element:'water'},
{id:'sect_sword_scabbard',name:'Roi Sắt Phù Đổng',cat:'sword',shape:'v2',rarity:'epic',tone:'#6fa897',icon:'✦',desc:'Độc môn Thánh Gióng: quật thiết bổng thần uy gây sát thương và rút ngắn 1 giây hồi chiêu cho trang bị cạnh bên.',stats:{atk:4,crit:.08},element:'metal',sectOnly:'sword'},
{id:'sect_fire_cauldron',name:'Xích Quỷ Long Lô',cat:'cauldron',shape:'sq',rarity:'epic',tone:'#c9563c',icon:'✦',desc:'Độc môn Lạc Long Quân: phun lửa rồng Xích Quỷ thiêu đốt 4 giây và hút 20% máu gây ra.',stats:{burst:12,hp:16},element:'fire',sectOnly:'fire'},
{id:'sect_alchemy_satchel',name:'Túi Ngọc Vân Hương',cat:'cauldron',shape:'h2',rarity:'epic',tone:'#6eab82',icon:'▣',desc:'Độc môn Mẫu Liễu Hạnh: mỗi 4 giây hồi 16 HP và +2 thể lực hoàn toàn miễn phí.',stats:{heal:8,hp:20},element:'wood',sectOnly:'alchemy'},
{id:'sect_guard_bastion',name:'Trấn Sơn Ấn Tản Viên',cat:'armor',shape:'sq',rarity:'epic',tone:'#a68755',icon:'◈',desc:'Độc môn Sơn Tinh: ấn thần Tản Viên dựng 20 khiên và giáng đòn theo 50% khiên hiện có.',stats:{def:7,hp:26},element:'earth',sectOnly:'guard'},
{id:'sect_ice_hairpin',name:'Thủy Long Hàn Lệnh',cat:'sword',shape:'v2',rarity:'epic',tone:'#72c4dc',icon:'✦',desc:'Độc môn Thủy Tinh: lệnh bài gọi sóng hàn gây sát thương, dựng 8 khiên và ngắt chiêu đối thủ.',stats:{def:3,crit:.10,qi:3},element:'water',sectOnly:'ice'},
{id:'sect_talisman_brush',name:'Thần Trượng Kỳ Duyên',cat:'talisman',shape:'v2',rarity:'epic',tone:'#b87c66',icon:'✦',desc:'Độc môn Chử Đồng Tử: gậy thần triệu lôi phù miễn phí mỗi 3 giây, vừa hồi 4 thể lực vừa giáng lôi kích.',stats:{qi:6,burst:8},element:'lightning',sectOnly:'talisman'},
{id:'banh_chung',name:'Bánh Chưng',cat:'pill',shape:'dot',rarity:'common',tone:'#769746',icon:'✦',desc:'Món ăn gói lá dong. Khi còn không quá 72% máu, hồi 15 máu một lần mỗi trận; nuôi sức Gióng nếu đặt cạnh vũ khí.',stats:{}},
{id:'trong_dong',name:'Trống Đồng',cat:'formation',shape:'sq',rarity:'rare',tone:'#b18a57',icon:'✦',desc:'Mỗi 5 giây, tiếng trống giảm 1 giây chờ của các món chủ động đặt cạnh và hồi 2 thể lực; tốn 1 thể lực.',stats:{hp:6}},
{id:'no_go',name:'Nỏ Gỗ',cat:'sword',shape:'h2',rarity:'rare',tone:'#bc9567',icon:'⚔',desc:'Bắn mỗi 5 giây, tốn 2 thể lực, 26 sát thương xuyên 40% giáp.',stats:{crit:.03},element:'wood'},
{id:'ao_to',name:'Áo Tơi',cat:'armor',shape:'v2',rarity:'common',tone:'#a8a26d',icon:'◈',desc:'Áo lá đan che mưa và giữ thân; +2 phòng ngự, +8 máu tối đa.',stats:{def:2,hp:8}},
{id:'curse_tam_ma',name:'Tâm Ma',cat:'curse',shape:'dot',rarity:'curse',tone:'#9c2b4a',icon:'☠',curse:true,desc:'Vật Nguyền không thể tự bán: chiếm 1 ô túi và giảm −3 Công khi mang theo. Hãy Giải nguyền tại Suối hoặc Chợ.',stats:{atk:-3}},
{id:'curse_da_am',name:'Đá Ám',cat:'curse',shape:'dot',rarity:'curse',tone:'#6b3fa0',icon:'✦',curse:true,desc:'Vật Nguyền không thể tự bán: chiếm 1 ô túi và tăng +1 giây hồi chiêu cho mọi trang bị đặt sát cạnh. Hãy Giải nguyền tại Suối hoặc Chợ.',stats:{}},
{id:'curse_bua_troi',name:'Bùa Trói',cat:'curse',shape:'dot',rarity:'curse',tone:'#8a2222',icon:'✦',curse:true,desc:'Vật Nguyền không thể tự bán: chiếm 1 ô túi và giảm −15 Máu tối đa khi mang theo. Hãy Giải nguyền tại Suối hoặc Chợ.',stats:{hp:-15}}
];
const ITEM_IMAGES={
banh_chung:'Assets/Items/banh_chung.webp',trong_dong:'Assets/Items/trong_dong.webp',no_go:'Assets/Items/no_go.webp',ao_to:'Assets/Items/ao_to.webp',
feng_sword:'Assets/Items/Portrait/feng_sword.png',blood_blade:'Assets/Items/Portrait/blood_blade.png',thunder_sword:'Assets/Items/Portrait/thunder_sword.png',ancient_sword:'Assets/Items/Portrait/ancient_sword.png',
qi_pill:'Assets/Items/Atlas/icon-00.webp',spring_pill:'Assets/Items/Atlas/icon-00.webp',burst_pill:'Assets/Items/Atlas/icon-00.webp',
fire_talisman:'Assets/Items/Portrait/fire_talisman.png',thunder_talisman:'Assets/Items/Portrait/thunder_talisman.png',diamond_talisman:'Assets/Items/diamond_talisman.png',
wood_armor:'Assets/Items/wood_armor.png',iron_armor:'Assets/Items/iron_armor.png',cloud_robe:'Assets/Items/cloud_robe.png',
gather_jade:'Assets/Items/gather_jade.png',five_orb:'Assets/Items/five_orb.png',cold_pendant:'Assets/Items/cold_pendant.png',
gold_cauldron:'Assets/Items/gold_cauldron.png',bronze_cauldron:'Assets/Items/bronze_cauldron.png',gather_formation:'Assets/Items/Atlas/icon-22.webp',seven_star:'Assets/Items/Atlas/icon-19.webp',
blue_bird:'Assets/Items/Atlas/icon-05.webp',fire_fox:'Assets/Items/fire_fox.png',turtle_shell:'Assets/Items/Atlas/icon-34.webp',
purple_ring:'Assets/Items/Atlas/icon-10.webp',blood_ring:'Assets/Items/Atlas/icon-10.webp',sword_manual:'Assets/Items/Atlas/icon-15.webp',ice_manual:'Assets/Items/Atlas/icon-15.webp',qi_manual:'Assets/Items/Atlas/icon-16.webp',low_stone:'Assets/Items/Atlas/icon-17.webp',mid_stone:'Assets/Items/Atlas/icon-17.webp',secret_scroll:'Assets/Items/Atlas/icon-16.webp',earth_seal:'Assets/Items/earth_seal.png',mountain_cauldron:'Assets/Items/mountain_cauldron.png',earth_blade:'Assets/Items/earth_blade.png',haste_bell:'Assets/Items/haste_bell.png',shield_hammer:'Assets/Items/shield_hammer.png',venom_gourd:'Assets/Items/venom_gourd.png',cursed_mirror:'Assets/Items/cursed_mirror.png',
mythic_thunder_sword:'Assets/Items/mythic_thunder_sword.png',mythic_blood_blade:'Assets/Items/mythic_blood_blade.png',mythic_alchemy_cauldron:'Assets/Items/mythic_alchemy_cauldron.png',mythic_mountain_hammer:'Assets/Items/mythic_mountain_hammer.png',mythic_frost_robe:'Assets/Items/mythic_frost_robe.png',mythic_star_array:'Assets/Items/mythic_star_array.png',
jade_flute:'Assets/Items/jade_flute.png',soul_lantern:'Assets/Items/soul_lantern.png',iron_fan:'Assets/Items/iron_fan.png',spirit_boots:'Assets/Items/spirit_boots.png',lotus_mirror:'Assets/Items/lotus_mirror.png',dragon_spear:'Assets/Items/dragon_spear.png',
ruby_gem:'Assets/Items/ruby_gem.png',amber_gem:'Assets/Items/amber_gem.png',venom_gem:'Assets/Items/venom_gem.png',frost_gem:'Assets/Items/frost_gem.png',
sect_sword_scabbard:'Assets/Items/sect_sword_scabbard.png',sect_fire_cauldron:'Assets/Items/sect_fire_cauldron.png',sect_alchemy_satchel:'Assets/Items/sect_alchemy_satchel.png',sect_guard_bastion:'Assets/Items/sect_guard_bastion.png',sect_ice_hairpin:'Assets/Items/sect_ice_hairpin.png',sect_talisman_brush:'Assets/Items/sect_talisman_brush.png',
curse_tam_ma:'Assets/Items/Portrait/curse_tam_ma.png',curse_da_am:'Assets/Items/Portrait/curse_da_am.png',curse_bua_troi:'Assets/Items/Portrait/curse_bua_troi.png'
};
const ENEMIES=[
{name:'Sói Trăng',kind:'Yêu thú',art:'wolf',sprite:'Assets/monsters/BattleSprites/monster-battle-00.webp',portrait:'Assets/monsters/Portraits/monster-00.webp',desc:'Yêu lang sống quanh rừng cổ, nanh vuốt ngưng tụ hàn khí.',hp:72,atk:9,def:1},
{name:'Lợn Rừng Bọc Giáp',kind:'Yêu thú',art:'bug',sprite:'Assets/monsters/BattleSprites/monster-battle-02.webp',portrait:'Assets/monsters/Portraits/monster-02.webp',desc:'Yêu thú có lớp giáp dày như huyền thiết, sức công phá rất mạnh.',hp:90,atk:7,def:4},
{name:'Rắn Vảy Xanh',kind:'Yêu thú',art:'snake',sprite:'Assets/monsters/BattleSprites/monster-battle-05.webp',portrait:'Assets/monsters/Portraits/monster-05.webp',desc:'Linh xà ẩn mình trong khe núi, độc khí có thể ăn mòn hộ thể.',hp:68,atk:11,def:1},
{name:'Kẻ cướp đường',kind:'Thổ phỉ',art:'cultist',sprite:'Assets/npc/MapSprites/npc-map-06.webp',portrait:'Assets/npc/Portraits/npc-10.webp',desc:'Một đối thủ lạc lối, dùng tà thuật cướp đoạt cơ hội.',hp:82,atk:10,def:2},
{name:'Gấu Đen Bọc Đá',kind:'Yêu thú',art:'golem',sprite:'Assets/monsters/BattleSprites/monster-battle-06.webp',portrait:'Assets/monsters/Portraits/monster-06.webp',desc:'Hùng yêu khoác giáp linh văn, da thịt cứng như đá.',hp:105,atk:8,def:5},
{name:'Hồ Tinh Chín Đuôi',kind:'Yêu Vương Tây Hồ',art:'wolf',tactic:'ho_tinh',sprite:'Assets/monsters/BattleSprites/monster-battle-12.webp',portrait:'Assets/monsters/Portraits/monster-12.webp',desc:'Cáo chín đuôi ẩn náu hang đá Tây Hồ, hóa lửa ma thiêu đốt tứ phương.',hp:245,atk:17,def:5}
];
const EXTRA_BEASTS=[
 ['Cáo Đuôi Đỏ','wolf',1,83,11,2,'Linh hồ nhanh nhẹn, dùng đuôi quét liên kích.'],
 ['Chim Ưng Trời Xanh','wolf',3,76,13,1,'Linh ưng từ trên cao lao xuống liên tục.'],
 ['Hổ Sấm Trắng','wolf',4,94,12,3,'Hổ yêu mang lôi văn, tấn công mạnh.'],
 ['Báo Lửa','wolf',7,80,14,1,'Yêu báo di chuyển nhanh, nanh vuốt nóng rực.'],
 ['Sư Tử Bờm Vàng','golem',8,125,11,6,'Sư yêu có hộ thể kim quang.'],
 ['Hươu Băng','snake',9,91,11,3,'Linh lộc dùng hàn khí ăn mòn hộ thể.'],
 ['Quạ Đen','wolf',10,87,13,2,'Yêu nha bay lướt qua rừng sâu.'],
 ['Cáo Đuôi Tím','snake',11,102,13,2,'Yêu hồ cổ xưa có linh độc.','ho_tinh'],
 ['Chằn Tinh','golem',4,112,13,4,'Đại yêu chằn tinh hung hãn, cứ 4 đòn phá 60% khiên chắn.','chan_tinh'],
 ['Quỷ Đói','snake',7,96,12,2,'Ác linh đói khát chuyên cướp một nửa lượng hồi máu của đối thủ.','quy_doi'],
 ['Thần Giữ Cửa','golem',8,118,11,5,'Cổ thần đá sao chép đúng trang bị mạnh nhất trong túi ngươi để phản kích.','than_giu_cua']
].map(([name,art,n,hp,atk,def,desc,tactic])=>({name,kind:'Yêu thú',art,tactic,hp,atk,def,desc,sprite:'Assets/monsters/BattleSprites/monster-battle-'+String(n).padStart(2,'0')+'.webp',portrait:'Assets/monsters/Portraits/monster-'+String(n).padStart(2,'0')+'.webp'}));
const INNER_BOSSES=[
 ['Ngư Tinh Biển Đông',13,360,23,6,'Đại ngư yêu dài trăm trượng quấy phá biển Đông, gọi sóng dữ hàn lôi.','chan_tinh'],
 ['Mộc Tinh Xương Cuồng',14,335,25,5,'Cổ thụ tinh nghìn năm đất Phong Châu, hồi sinh lực cực mạnh nhưng rất sợ lửa.','moc_tinh'],
 ['Thuồng Luồng Long Uyên',15,390,21,8,'Thuồng luồng cổ đại dâng sóng ngầm làm chậm mọi trang bị ở hàng dưới cùng túi.','thuong_luong']
].map(([name,n,hp,atk,def,desc,tactic])=>({name,kind:'Thú thiêng cổ đại',art:'wolf',tactic,hp,atk,def,desc,sprite:'Assets/monsters/BattleSprites/monster-battle-'+n+'.webp',portrait:'Assets/monsters/Portraits/monster-'+n+'.webp'}));
ENEMIES.push(...EXTRA_BEASTS);
const BEAST_ENEMIES=ENEMIES.filter(e=>e.kind==='Yêu thú');
// All eight npc-map sprites below are human cultivators; 08–15 are beasts/props.
const HUMAN_ENCOUNTERS=[
 {name:'Tay gươm áo xanh',kind:'Thổ phỉ · Tay gươm',human:true,art:'cultist',style:'sword',map:0,portrait:5,hp:82,atk:10,def:2,desc:'Một tay gươm du phương chặn đường, kiếm thế nhanh và chuẩn.'},
 {name:'Thanh Hà',kind:'Thổ phỉ · Thầy bùa',human:true,art:'cultist',style:'ice',map:1,portrait:0,hp:76,atk:11,def:1,desc:'Nữ tướng dùng pháp thuật khống chế, ra đòn lạnh lẽo.'},
 {name:'Võ sĩ mày bạc',kind:'Thổ phỉ · Võ sĩ',human:true,art:'cultist',style:'guard',map:2,portrait:4,hp:102,atk:9,def:4,desc:'Một hộ pháp lão luyện, giỏi dựng hộ thể và phản kích.'},
 {name:'Kẻ cướp áo đỏ',kind:'Thổ phỉ · Phóng lửa',human:true,art:'cultist',style:'fire',map:3,portrait:7,hp:80,atk:12,def:1,desc:'Đối thủ áo đỏ điều khiển hỏa phù, có thể để lại hỏa độc.'},
 {name:'Thầy bùa giữ đường',kind:'Thổ phỉ · Bày trận',human:true,art:'cultist',style:'talisman',map:4,portrait:14,hp:88,atk:11,def:3,desc:'Trận sư mang theo phù trận, có thể phá rối thể lực.'},
 {name:'Tử Hà',kind:'Thổ phỉ · Tay băng',human:true,art:'cultist',style:'ice',map:5,portrait:9,hp:84,atk:11,def:2,desc:'Tay băng dùng hàn khí làm chậm nhịp xuất chiêu.'},
 {name:'Kẻ cướp đường',kind:'Thổ phỉ · Yểm bùa',human:true,art:'cultist',style:'talisman',map:6,portrait:10,hp:86,atk:12,def:2,desc:'Một đối thủ lạc lối, dùng tà thuật cướp đoạt cơ hội.'},
 {name:'Băng Vân',kind:'Thổ phỉ · Tay gươm',human:true,art:'cultist',style:'sword',map:7,portrait:3,hp:92,atk:13,def:2,desc:'Tay gươm áo trắng tung kiếm khí sắc bén, công kích mạnh.'}
];
const MAP_POS={0:[135,825],1:[275,650],2:[485,825],3:[255,425],4:[555,600],5:[825,755],6:[695,390],7:[865,525],8:[505,190],9:[835,265],10:[235,165]};
const MAP_EDGES=[[0,1],[0,2],[1,3],[1,4],[2,4],[2,5],[3,6],[4,6],[4,7],[5,7],[6,8],[6,9],[7,9],[8,10],[9,10]];
const MAP_LABELS={0:'Khởi Hành',1:'Rừng Linh',2:'Cổ Miếu',3:'Hẻm Núi',4:'Chợ',5:'Suối',6:'Động Phủ',7:'Tàn Tích',8:'Sơn Môn',9:'Cấm Địa',10:'Đài Giao đấu'};
const MAP_LANDMARKS={0:2,1:3,2:1,3:6,4:2,5:7,6:5,7:8,8:3,9:4,10:8};
const NODE_ICONS={battle:'♞',elite:'⚔',treasure:'◆',merchant:'₫',event:'?',rest:'≈',boss:'♛',start:'➜'};
const NODE_NAMES={battle:'Yêu thú chiếm đường',elite:'Thổ phỉ trấn thủ',treasure:'Rương cơ hội',merchant:'Chợ phiên',event:'Chuyện dọc đường',rest:'Suối tĩnh dưỡng',boss:'Đài Giao đấu'};
const NODE_SCENES={0:2,1:3,2:0,3:1,4:2,5:3,6:5,7:4,8:3,9:4,10:0};
const NODE_DESCRIPTIONS={battle:'Một yêu thú chiếm đường. Đánh bại nó để nhận đồng và chọn chiến lợi phẩm.',elite:'Một thổ phỉ hoặc đệ tử môn phái đang trấn giữ đường núi. Hãy chuẩn bị đối phó với đòn đánh của quân cướp.',treasure:'Một rương đồ cổ bị bỏ quên. Chọn một món bảo vật để mang theo.',merchant:'Thương nhân lưu động đang dựng quầy. Có thể mua trang bị và thuốc trước khi đi tiếp.',event:'Một chuyện dọc đường bất ngờ đang chờ phía trước. Lựa chọn của ngươi có thể đem lại lợi ích hoặc tổn thất.',rest:'Suối hội tụ thể lực. Có thể nghỉ hồi phục trước chặng đường kế tiếp.',boss:'Đây là cửa ải cuối. Yêu vương trấn giữ truyền thừa đang chờ kẻ đủ bản lĩnh.'};
const NODE_REWARDS={battle:'Đồng · chiến lợi phẩm từ yêu thú',elite:'Chắc chắn rơi Bảo vật · Đồng thưởng cao · Trang bị mạnh',treasure:'Chọn 1 trong 3 bảo vật cổ',merchant:'Mua thuốc · trang bị · phù chú',event:'Chuyện dọc đường ngẫu nhiên · lựa chọn có đánh đổi',rest:'Hồi phục máu · ổn định hành trang',boss:'Truyền thừa · 12 Điểm tài · đồng'};
const SKILL_BRANCHES=[
 {id:'combat',name:'Võ nghệ · Chiến Đấu'},
 {id:'bag',name:'Nghề thủ công · Hành Trang'},
 {id:'luck',name:'May mắn · Cơ hội'}
];
const SKILL_TREE=[
 {id:'atk',branch:'combat',name:'Tay kiếm',desc:'+1 công cơ bản mỗi cấp.',max:10,base:10,step:6},
 {id:'hp',branch:'combat',name:'Sức bền',desc:'+9 máu tối đa mỗi cấp.',max:10,base:10,step:6},
 {id:'first_qi',branch:'combat',name:'Lấy đà',desc:'+2 thể lực khởi đầu mỗi trận (tăng trần thể lực tương ứng).',max:3,base:18,step:14,req:{id:'atk',lv:1}},
 {id:'immortal',branch:'combat',name:'Thoát hiểm',desc:'Chặn đòn chí tử 1 lần mỗi chuyến, hồi 30% HP tối đa và tạo 10 khiên.',max:1,base:45,step:0,req:{id:'hp',lv:2}},
 {id:'limit_break',branch:'combat',name:'Vượt giới hạn',desc:'Nâng trần Kích phát (+10%/cấp) và Dưỡng dược (+6/cấp).',max:2,base:30,step:25,req:{id:'first_qi',lv:1}},
 {id:'bag_start',branch:'bag',name:'Túi rộng',desc:'Khởi đầu chuyến với túi 5×5 (Cấp 1) hoặc 6×5 (Cấp 2).',max:2,base:28,step:32},
 {id:'forge_master',branch:'bag',name:'Thợ rèn',desc:'+12% sát thương, hồi phục và khiên cho mọi trang bị & Báu vật ghép đồ mỗi cấp.',max:2,base:20,step:20},
 {id:'floor_heal',branch:'bag',name:'Dưỡng sức',desc:'Tăng hồi phục khi lên tầng mới (+15% HP tối đa/cấp, từ 50% lên 80%).',max:2,base:22,step:20},
 {id:'heirloom',branch:'bag',name:'Của để dành',desc:'Tự động mang theo 1 trang bị giá trị nhất từ chuyến trước sang chuyến mới.',max:1,base:50,step:0,req:{id:'bag_start',lv:1}},
 {id:'gold',branch:'luck',name:'Vốn liếng',desc:'+10 đồng khởi đầu mỗi chuyến.',max:6,base:12,step:8},
 {id:'shop',branch:'luck',name:'Quen mặt ở chợ',desc:'+1 ô hàng Chợ và giảm 2 đồng chi phí dịch vụ mỗi cấp.',max:2,base:20,step:16},
 {id:'reroll',branch:'luck',name:'Đổi vận',desc:'Đổi lại 3 chiến lợi phẩm/rương đồ (1 lần/cấp mỗi tầng).',max:2,base:25,step:22,req:{id:'gold',lv:1}},
 {id:'dao_greed',branch:'luck',name:'Học rộng',desc:'+20% Điểm tài thu được khi vượt tầng hoặc kết thúc chuyến.',max:4,base:24,step:18,req:{id:'gold',lv:1}},
{"id": "wall", "branch": "combat", "name": "Khiên mây", "desc": "Vào trận có thêm 6 khiên mỗi cấp.", "max": 2, "base": 12, "step": 12, "req": {"id": "hp", "lv": 1}},
{"id": "sight", "branch": "combat", "name": "Mắt ưng", "desc": "Thêm 3 điểm phần trăm chí mạng mỗi cấp.", "max": 2, "base": 12, "step": 12, "req": {"id": "atk", "lv": 1}},
{"id": "steady", "branch": "combat", "name": "Thế trụ", "desc": "Thêm 1 phòng thủ mỗi cấp.", "max": 2, "base": 12, "step": 12, "req": {"id": "wall", "lv": 1}},
{"id": "needle", "branch": "bag", "name": "Khéo khâu", "desc": "Mua mỗi khung túi rẻ hơn 1 đồng mỗi cấp.", "max": 2, "base": 12, "step": 12, "req": {"id": "bag_start", "lv": 1}},
{"id": "scrap", "branch": "bag", "name": "Tận dụng", "desc": "Mỗi lần ghép thành công thu 2 đồng mỗi cấp.", "max": 2, "base": 12, "step": 12, "req": {"id": "forge_master", "lv": 1}},
{"id": "salve", "branch": "bag", "name": "Thuốc lá rừng", "desc": "Hồi thêm 5 máu mỗi cấp khi ghép thành công.", "max": 2, "base": 12, "step": 12, "req": {"id": "scrap", "lv": 1}},
{"id": "hunt", "branch": "luck", "name": "Săn thưởng", "desc": "Thắng mỗi trận nhận thêm 2 đồng mỗi cấp.", "max": 2, "base": 12, "step": 12, "req": {"id": "gold", "lv": 1}},
{"id": "field", "branch": "luck", "name": "Dày dạn", "desc": "Mỗi trận thắng thêm 1 kinh nghiệm mỗi cấp.", "max": 2, "base": 12, "step": 12, "req": {"id": "hunt", "lv": 1}},
{"id": "rested", "branch": "luck", "name": "Nước nguồn", "desc": "Nghỉ ở suối hồi thêm 8% máu tối đa mỗi cấp.", "max": 2, "base": 12, "step": 12, "req": {"id": "shop", "lv": 1}}
];
const FLOOR_MODS=[
 {id:'blood_curse',name:'Lời nguyền vết thương',desc:'Hiệu quả hồi máu của đối thủ trong trận giảm 25%.'},
 {id:'iron_bastion',name:'Giáp sắt',desc:'Mọi kẻ địch khởi đầu trận với khiên dày theo độ sâu tầng.'},
 {id:'qi_drain',name:'Đất thiêng hút sức',desc:'Đòn đánh của địch có 35% cơ hội rút 1 thể lực của đối thủ.'},
 {id:'frenzy',name:'Cơn thịnh nộ',desc:'Kẻ địch tăng 15% sát thương và +10% tỷ lệ chí mạng.'},
 {id:'thorns',name:'Gai phản đòn',desc:'Kẻ địch phản lại sát thương mỗi khi bị kỹ năng đánh trúng.'}
];
const POTIONS={
 hp_pot:{id:'hp_pot',name:'Thuốc cầm máu',icon:'🧪',color:'#e05a65',price:8,desc:'Hồi ngay +32 HP (+4 mỗi tầng) ngay trong trận.'},
 shield_pot:{id:'shield_pot',name:'Bùa Kim Cương',icon:'🛡',color:'#6eb6e8',price:8,desc:'Dựng ngay +26 Khiên tức thì để đỡ đòn nặng của trùm.'},
 qi_pot:{id:'qi_pot',name:'Nước gừng',icon:'⚡',color:'#f0c451',price:7,desc:'Hồi ngay +6 Thể lực để kích hoạt dồn loạt trang bị.'},
 fire_pot:{id:'fire_pot',name:'Bột Hỏa Long',icon:'🔥',color:'#ff7b3b',price:9,desc:'Gieo ngay +4 tầng Hỏa Diễm lên đối thủ trong trận.'},
 cleanse_pot:{id:'cleanse_pot',name:'Linh Lộ Giải Độc',icon:'💧',color:'#68d6b2',price:8,desc:'Xóa sạch Độc & Cháy, giải khóa đồ bị mê hoặc và hồi +14 HP.'}
};
const POTION_IDS=Object.keys(POTIONS);
function randomPotionId(){return POTION_IDS[Math.floor(Math.random()*POTION_IDS.length)];}
function grantPotion(r=current(),id=null){
 r.potions??=[];if(r.potions.length>=3)return null;
 const pid=id&&POTIONS[id]?id:randomPotionId();
 r.potions.push(pid);return POTIONS[pid];
}
function usePotion(idx){
 const r=current();if(!r||r.phase!=='battle'||!r.combat||r.hp<=0||!r.enemy||r.enemy.hp<=0)return;
 r.potions??=[];const pid=r.potions[idx];const p=POTIONS[pid];if(!p)return;
 r.potions.splice(idx,1);
 const c=r.combat,s=stats(),e=r.enemy;
 let flash='';
 if(pid==='hp_pot'){
  const amt=32+Math.max(0,(r.region-1)*4);
  const gained=Math.min(s.hpMax-r.hp,amt);r.hp+=gained;c.totals.healing+=gained;
  flash=`🧪 +${gained} HP!`;playCue('heal');
  addLog(`Dùng ${p.name}: hồi ngay +${gained} HP!`,'good');
 }else if(pid==='shield_pot'){
  const add=Math.min(26,60-(c.shield||0));c.shield=(c.shield||0)+Math.max(0,add);
  flash=`🛡 +${Math.max(0,add)} KHIÊN!`;playCue('shield');
  addLog(`Dùng ${p.name}: dựng ngay +${Math.max(0,add)} khiên!`,'good');
 }else if(pid==='qi_pot'){
  const before=c.energy||0;c.energy=Math.min(c.energyMax||12,before+6);
  flash=`⚡ +${c.energy-before} THỂ LỰC!`;playCue('lightning');
  addLog(`Dùng ${p.name}: hồi ngay +${c.energy-before} thể lực!`,'good');
 }else if(pid==='fire_pot'){
  c.burn=Math.max(c.burn||0,4);c.burnDamage=Math.max(c.burnDamage||4,5);
  c.burnStacks=(c.burnStacks||0)+4;
  const detNeed=carries(r,'ember_core')?4:6;
  if(c.burnStacks>=detNeed&&e.hp>0){
   const boom=c.burnStacks*4;c.burnStacks=0;e.hp=Math.max(0,e.hp-boom);c.totals.damage+=boom;
   r.battleShake=true;flash=`🔥 NỔ HỎA DIỄM -${boom}!`;
   addLog(`Dùng ${p.name}: Kích nổ Hỏa Diễm gây ${boom} sát thương!`,'good');
  }else{
   flash='🔥 +4 HỎA DIỄM!';
   addLog(`Dùng ${p.name}: gieo 4 tầng Hỏa Diễm lên ${e.name}!`,'good');
  }
  playCue('fire');
 }else if(pid==='cleanse_pot'){
  c.poison=0;c.rivalBurn=0;c.heroStun=0;
  for(const sk of (c.skills||[]))sk.disabledUntil=0;
  const gained=Math.min(s.hpMax-r.hp,14);r.hp+=gained;c.totals.healing+=gained;
  flash=`💧 GIẢI ĐỘC +${gained} HP!`;playCue('cleanse');
  addLog(`Dùng ${p.name}: xóa toàn bộ độc/cháy/mê hoặc và hồi +${gained} HP!`,'good');
 }
 r.potionFlash={text:flash,at:Date.now(),color:p.color};
 renderStats();renderActivity();save();
 if(e.hp<=0){scheduleBattle(()=>finishBattle(true),650);}
}
function renderPotionBelt(r){
 const pots=r.potions||[];
 return `<div class="potion-belt" aria-label="Thanh Thuốc Chủ Động">${[0,1,2].map(i=>{
  const pid=pots[i],p=pid?POTIONS[pid]:null;
  if(!p)return `<span class="potion-slot empty" title="Ô Thuốc trống (nhặt sau trận hoặc mua tại Chợ)"><i>○</i></span>`;
  const active=r.phase==='battle'&&r.hp>0&&r.enemy?.hp>0;
  return `<button type="button" class="potion-slot filled" data-use-potion="${i}" style="--pot:${p.color}" ${active?'':'disabled'} title="[Phím ${i+1}] ${esc(p.name)}: ${esc(p.desc)}"><kbd class="potion-kbd">${i+1}</kbd><span>${p.icon}</span><small>${esc(p.name.split(' ').slice(-1)[0])}</small></button>`;
 }).join('')}</div>`;
}
const ACT_LAND_NAMES=['Hồ Tây','Biển Đông','Phong Châu','Đầm Giao Long'];
const GAME_TITLE='Dấu Thiêng';
const STORY_PROLOGUE='Đêm trước hội làng, tiếng trống đồng bỗng tắt. Bốn dấu thiêng gìn giữ sông núi bị vỡ, yêu quái từ rừng sâu và đáy nước tràn về. Rùa Vàng mang tới một tấm bản đồ rách và gửi lời nhờ cậy đến các vị anh hùng trong truyền thuyết Việt. Họ được nhờ tìm lại bốn dấu thiêng.';
const STORY_FRAMES=[
 {file:'01-tieng-trong.webp',title:'Tiếng trống lặng',alt:'Đình làng thắp đèn trước hội, người dân đứng quanh chiếc trống đồng.',text:'Đêm trước hội làng, tiếng trống đồng bỗng tắt. Không ai hiểu vì sao.'},
 {file:'02-bon-dau.webp',title:'Bốn dấu thất lạc',alt:'Bốn mảnh dấu sáng rực vỡ ra giữa màn sương đen.',text:'Bốn dấu thiêng gìn giữ sông núi vỡ vụn. Yêu quái từ rừng sâu và đáy nước tràn về.'},
 {file:'03-rua-vang.webp',title:'Lời gọi từ Rùa Vàng',alt:'Rùa Vàng nổi lên bên đầm sen dưới ánh trăng và trao tấm bản đồ rách.',text:'Rùa Vàng gửi lời nhờ cậy đến các vị anh hùng đất Việt: tìm lại bốn dấu thiêng, trả bình yên về cho làng biển.'}
];
let storyCinema=null;
function drawStoryCinema(){
 if(!storyCinema)return;
 const i=storyCinema.index,f=STORY_FRAMES[i];
 const img=$('cinema-image');
 img.src='Assets/Story/'+f.file;img.alt=f.alt;
 $('cinema-title').textContent=f.title;
 $('cinema-caption').textContent=f.text;
 $('cinema-page').textContent=(i+1)+' / '+STORY_FRAMES.length;
 $('cinema-prev').disabled=i===0;
 $('cinema-next').textContent=i===STORY_FRAMES.length-1?(storyCinema.remember?'Chọn tướng →':'Kết thúc'):'Tiếp theo →';
}
function openStoryCinema({remember=false,onFinish=null}={}){
 if(storyCinema)return;
 const resumeBattle=!!(current()?.phase==='battle'&&state.battleTimer&&!state.battlePaused);
 if(resumeBattle){clearTimeout(state.battleTimer);state.battleTimer=null;}
 storyCinema={index:0,remember,onFinish,resumeBattle,focus:document.activeElement,preloaded:[]};
 if(typeof Image!=='undefined'){for(const f of STORY_FRAMES){const im=new Image();im.src='Assets/Story/'+f.file;storyCinema.preloaded.push(im);}}
 $('story-cinema').hidden=false;drawStoryCinema();$('cinema-next').focus?.();
}
function closeStoryCinema(){
 if(!storyCinema)return;
 const session=storyCinema;storyCinema=null;$('story-cinema').hidden=true;
 if(session.remember){state.meta.storyIntroSeen=true;save();}
 if(session.resumeBattle&&current()?.phase==='battle'&&$('start-screen').hidden&&!state.battlePaused)startAutoBattle();
 if(session.onFinish)session.onFinish();
 else session.focus?.focus?.();
}
function stepStoryCinema(n){
 if(!storyCinema)return;
 if(storyCinema.index+n>=STORY_FRAMES.length){closeStoryCinema();return;}
 storyCinema.index=Math.max(0,storyCinema.index+n);drawStoryCinema();
}
function beginHeroSelection(force){
 if(current()?.phase==='battle'){chooseSect(force);return;}
 if(!state.meta.storyIntroSeen)openStoryCinema({remember:true,onFinish:()=>chooseSect(force)});
 else chooseSect(force);
}
function startJourneyStory(){openChapterStory(true,true);}

const STORY_ACTS=[
 {name:'Hồ Tây',title:'Tiếng trống lặng',seal:'Dấu Sen',enemy:'Hồ Tinh Chín Đuôi',art:'ho-tay',intro:'Sương đen tràn qua đầm sen. Những chiếc thuyền cuối cùng trở về không có người chèo. Người giữ miếu kể rằng một mảnh dấu nằm trong hang Hồ Tinh.',goal:'Tìm Dấu Sen và mở đường về bến nước.',ending:'Sương tan, sen lại nở. Tiếng trống đầu tiên vang lên, hướng về phía biển.',next:'Một ngư dân mang về mảnh lưới cháy sém và tin dữ từ cửa biển.',boss:'Dấu Sen đã chìm trong màn sương của ta. Ngươi muốn đưa nó về làng ư?'},
 {name:'Biển Đông',title:'Lưới rách ngoài khơi',seal:'Dấu Sóng',enemy:'Ngư Tinh Biển Đông',art:'bien-dong',intro:'Những bến chài vắng tiếng gọi. Ngư Tinh cuộn sóng giữ Dấu Sóng dưới hang đá; dân làng không thể ra khơi.',goal:'Lấy Dấu Sóng, trả lại đường biển cho làng chài.',ending:'Sóng dữ lắng xuống. Ngư dân thắp đèn đưa thuyền về bờ.',next:'Từ phía Phong Châu, một đoàn người chạy nạn kể về rễ cây bò vào sân đền.',boss:'Dấu Sóng thuộc về vực sâu. Không chiếc thuyền nào vượt qua ta!'},
 {name:'Phong Châu',title:'Rễ đen dưới mái đền',seal:'Dấu Cội',enemy:'Mộc Tinh Xương Cuồng',art:'phong-chau',intro:'Rễ đen quấn quanh đền cổ, giếng làng cạn nước. Mộc Tinh hút sức sống từ Dấu Cội, khiến rừng già ngày một lan rộng.',goal:'Giải thoát Dấu Cội và cứu nguồn nước làng.',ending:'Rễ đen rút về đất. Người làng mở lại giếng và dựng bếp lửa trước sân đền.',next:'Rùa Vàng chỉ về một đầm sâu, nơi dấu cuối cùng đã mất.',boss:'Ta đã bén rễ vào Dấu Cội. Trăm năm nữa ngươi cũng không nhổ nổi!'},
 {name:'Đầm Giao Long',title:'Ngọn đèn bên bờ đầm',seal:'Dấu Đò',enemy:'Thuồng Luồng Long Uyên',art:'dam-giao-long',intro:'Ở bến đò cuối cùng, tiếng gọi từ hai bờ không còn gặp nhau. Thuồng Luồng giữ Dấu Đò dưới vực nước; bốn dấu chỉ có thể nối lại khi đầm yên.',goal:'Thu hồi Dấu Đò và nối lại bốn dấu thiêng.',ending:'Bốn dấu hòa vào thân trống cũ. Tiếng trống vọng qua núi, làng và biển; người dân lại tìm được đường về.',next:'Con đường về nhà đã mở. Những miền xa hơn vẫn còn cần người giúp đỡ.',boss:'Bến đò này đã quên tiếng người. Dấu Đò sẽ ở lại dưới đáy đầm cùng ta.'}
];
const HERO_MOTIVES={
 sword:'Gióng muốn những đứa trẻ trong làng lại được lớn lên bên ruộng lúa yên lành.',
 fire:'Lạc Long Quân nghe lời cầu cứu của người dân ven biển và quyết tìm nguồn cơn sóng dữ.',
 alchemy:'Mẫu Liễu Hạnh muốn dứt tai ương, chữa lành những người đã chịu khổ.',
 guard:'Sơn Tinh rời núi để bảo vệ nguồn nước, bờ đê và dân làng.',
 ice:'Thủy Tinh nghe dòng nước đổi khác và quyết ngăn yêu quái lợi dụng sức nước hại dân.',
 talisman:'Chử Đồng Tử lên đường để những bến sông lại có người buôn bán, gặp gỡ.'
};
function storyAct(r=current()){return STORY_ACTS[(r?.region||1)-1]||null;}
function storyRecovered(r=current()){
 const seen=new Set((r?.routeHistory||[]).map(x=>x.region).filter(x=>Number.isInteger(x)&&x>=1&&x<=4));
 if(r?.phase==='victory'&&r.region>=1&&r.region<=4)seen.add(r.region);
 return seen;
}
function storyProgress(r=current(),details=false){
 const got=storyRecovered(r);
 return `<div class="story-seals">${STORY_ACTS.map((a,i)=>{const n=i+1,cleared=got.has(n),past=!!r&&n<r.region&&!cleared;return `<div class="story-seal ${cleared?'recovered':past?'prior':n===r?.region?'active':''}"><span>${cleared?'✓':past?'–':n===r?.region?'◆':'◇'}</span><div><b>${details?esc(a.name)+' · ':''}${esc(a.seal)}</b><small>${cleared?'Đã tìm lại':past?'Hồi đã qua / bỏ qua':n===r?.region?'Đang tìm':'Chưa tới'}</small>${details?'<p>'+esc(a.goal)+'</p>':''}</div></div>`;}).join('')}</div>`;
}
function storyChapter(r=current(),won=false){
 const a=storyAct(r);if(!a)return '';
 return `<section class="story-chapter"><img src="Assets/backgrounds/land-${a.art}.webp" alt="${esc(a.name)}"><div class="story-chapter-copy"><span class="eyebrow">HỒI ${r.region} · ${esc(a.name)}</span><h3>${esc(won?'Đã tìm lại '+a.seal:a.title)}</h3><p>${esc(won?a.ending:a.intro)}</p><p class="story-objective">${esc(won?a.next:a.goal)}</p></div></section>`;
}
function storyBook(){
 const r=state.setupPending?null:current(),chapter=r&&r.region<=4?storyChapter(r,r.phase==='victory'):'';
 const body=`<div class="modal-panes story-panes"><section data-pane-label="Mở đầu"><div class="story-prologue"><img src="Assets/backgrounds/start.webp" alt=""><div><p>${esc(STORY_PROLOGUE)}</p></div></div></section>${r?`<section data-pane-label="Tướng">${championStoryCard(r)}</section>`:''}${chapter?`<section data-pane-label="Hồi hiện tại">${chapter}</section>`:''}<section data-pane-label="Bốn miền" class="story-wide">${storyProgress(r,true)}<p class="story-note">Truyện giả tưởng lấy cảm hứng từ truyền thuyết Việt. Dấu thiêng không chiếm ô hành trang.</p></section></div>`;
 showModal('Dấu Thiêng · Chuyện bốn miền',body,[{label:'Xem truyện bằng tranh',onClick:()=>openStoryCinema()},{label:'Đóng',secondary:true}]);
}
function championStoryCard(r){
 const hero=sectFor(r.sectId),ident=mcIdentity(hero.art);
 return `<div class="chosen-champ-story"><img src="${ident.sprite}" alt="${esc(hero.name)}"><div><span class="eyebrow">TƯỚNG XUẤT TRẬN</span><h3>${esc(hero.name)}</h3><p>${esc(HERO_MOTIVES[hero.id]||'')}</p></div></div>`;
}
function openChapterStory(first=false,illustrated=false){
 const r=current();if(!r||!storyAct(r))return;
 const hero=first?`<section data-pane-label="Tướng">${championStoryCard(r)}${!illustrated?`<p class="story-note">${esc(STORY_PROLOGUE)}</p>`:''}${r.region>1?'<p class="story-note">Khởi hành giữa truyện. Hai dấu đầu không được tính là do bạn thu hồi.</p>':''}</section>`:'';
 const content=`<div class="modal-panes chapter-panes">${hero}<section data-pane-label="Hồi hiện tại">${storyChapter(r)}</section><section class="story-wide" data-pane-label="Dấu thiêng">${storyProgress(r)}</section></div>`;
 const actions=first&&r.blessingPending?[{label:'Xem túi trước',secondary:true},{label:'Nhận lời chúc',onClick:openStartingBlessing}]:[{label:'Lên đường'}];
 showModal(first?`${sectFor(r.sectId).name} · Hồi ${r.region}`:'Hồi '+r.region+' · '+storyAct(r).title,content,actions);
}

const BOSS_DIALOGUES={
 'Hồ Tinh Chín Đuôi':{
  boss:'Đêm nay sương phủ kín Hồ Tây. Ngươi còn nhớ đường về bến chăng?',
  hero:'Ta nghe tiếng mái chèo của dân chài. Chừng nào họ chưa về bờ, ta còn ở đây.',
  bySect:{
   fire:['Lạc Long Quân! Ngươi từng dâng nước phá hang ta, nay lại dám đơn thân tìm tới?','Một lần chưa chừa thì ta dùng lửa rồng Xích Quỷ quét sạch hang đá Tây Hồ!'],
   sword:['Thằng bé cưỡi ngựa sắt định múa roi trước lửa ma chín đuôi sao?','Roi sắt có gãy, làng ta vẫn còn tre — xem ngươi đỡ nổi mấy đòn!'],
   alchemy:['Vân Hương Thánh Mẫu cũng muốn tranh đấu chốn hồ thiêng này ư?','Trừ yêu an dân là bổn phận. Đừng hòng dùng tà mị mê hoặc lòng người!']
  }
 },
 'Ngư Tinh Biển Đông':{
  boss:'Thuyền nào qua cửa biển này cũng phải nộp cho ta một mạng!',
  hero:'Làng chài đã mất đủ người rồi. Từ nay thuyền ra khơi sẽ về đủ mặt.',
  bySect:{
   fire:['Long Vương tới rồi sao? Sắt nung đỏ của ngươi liệu có xuyên nổi vảy thép của ta?','Hôm nay ta đem khối sắt nung từ núi tổ kết liễu họa Ngư Tinh Biển Đông!'],
   ice:['Thủy Tinh! Ngươi cũng gọi sóng mà dám đối đầu với ta trên Biển Đông ư?','Hải Triều của ta mới là chúa tể nước — yêu ngư như ngươi chỉ đáng làm mồi!'],
   guard:['Sơn Tinh rời núi Tản Viên xuống biển thì còn sức gì để chặn sóng dữ?','Núi chẳng sợ sóng. Dù ở Biển Đông, Tản Viên Sơn Thánh vẫn đứng vững như bàn thạch!']
  }
 },
 'Mộc Tinh Xương Cuồng':{
  boss:'Rễ ta luồn dưới từng mái nhà ở Phong Châu. Ngươi chặt nổi bao nhiêu rễ?',
  hero:'Ta mang theo lưỡi rìu của cả làng. Cứ thử xem!',
  bySect:{
   sword:['Làng Gióng có tre ngà, nhưng trước Mộc Tinh nghìn năm thì chỉ như cỏ non!','Tre ngà từng quét sạch giặc Ân, nay cũng đủ đánh gãy cổ thụ Xương Cuồng!'],
   fire:['Đem lửa đến đất Phong Châu ư? Rừng già của ta sẽ nuốt chửng ngươi trước khi lửa kịp bén!','Gỗ mục gặp lửa rồng chỉ còn tro tàn — chuẩn bị chịu thiêu đốt đi!'],
   talisman:['Chử Đồng Tử tay gậy tre nón lá mà dám bước vào rừng Xương Cuồng sao?','Một chiếc gậy thần, một đạo lôi phù — đủ phá tan yêu khí Phong Châu!']
  }
 },
 'Thuồng Luồng Long Uyên':{
  boss:'Dưới đáy đầm còn bao nhiêu gươm giáo. Túi của ngươi cũng sẽ nằm lại đây.',
  hero:'Ta đến mở lại đường đò. Bà con hai bờ đã đợi lâu rồi.',
  bySect:{
   guard:['Sơn Tinh! Nước đầm Long Uyên sâu hơn cả lũ sông Đà — lần này ngươi có dâng nổi núi không?','Nước dâng một thước, núi cao một trượng. Đầm sâu đến mấy cũng phải lùi bước!'],
   ice:['Cùng mang dòng nước mà ngươi lại đứng về phía nhân gian đánh ta sao, Thủy Tinh?','Nước nuôi sống dân làng. Ta không để ngươi cướp lấy dòng nước ấy!'],
   alchemy:['Mẫu Liễu Hạnh định dùng hương hoa cảm hóa Thuồng Luồng nghìn năm ư?','Hương sen thanh tịnh đi cùng thiên lôi — hãy xem yêu đầm có giữ nổi mình!']
  }
 }
};
function renderBossDialogue(r,e){
 const entry=BOSS_DIALOGUES[e.name]||BOSS_DIALOGUES['Hồ Tinh Chín Đuôi'];
 const pair=entry.bySect?.[r.sectId];
 const bossLine=storyAct(r)?.boss|| (pair?pair[0]:entry.boss);
 const heroLine=pair?pair[1]:entry.hero;
 const sec=sectFor(r.sectId);
 return `<div class="boss-dialogue-box"><div class="bd-line bd-boss"><img src="${e.portrait||e.sprite}" alt=""><div><b>${esc(e.name)}</b><p>“${esc(bossLine)}”</p></div></div><div class="bd-line bd-hero"><div><b>${esc(sec.name)}</b><p>“${esc(heroLine)}”</p></div><img src="Assets/mc/face/${sec.art}.webp" alt=""></div></div>`;
}
const HERO_EPILOGUES={
 sword:{title:'Tiếng tre làng Gióng',quote:'“Roi sắt gãy còn có tre ngà, yêu khí tan thì sông núi thái bình.”',body:'Sau khi quét sạch tứ đại yêu vương từ Hồ Tây đến Đầm Giao Long, Thánh Gióng thu gọn túi hành trang rồi cưỡi ngựa sắt bay thẳng lên đỉnh Sóc Sơn. Ánh kim quang từ lưỡi giáo và bó tre ngà vẫn sáng rực giữa mây trời, để lại huyền thoại bất diệt về người anh hùng làng Gióng.'},
 fire:{title:'Biển yên sóng lặng',quote:'“Lửa rồng chẳng đốt hại muôn dân, chỉ thiêu rụi những bóng tối dám xâm phạm cõi Nam.”',body:'Lạc Long Quân thu hồi lửa rồng vào Xích Quỷ Long Lô, bốn vùng sơn hà từ Hồ Tây, Biển Đông tới Phong Châu đều yên sóng lặng gió. Trên bờ biển sớm mai, ánh ráng đỏ phản chiếu bóng rồng uốn lượn — lời hứa ngàn đời bảo hộ con cháu Lạc Hồng vẫn vẹn nguyên.'},
 alchemy:{title:'Hương sen trở lại',quote:'“Một nén hương thanh tẩy yêu khí, một túi ngọc dưỡng lại bình an cho trăm nhà.”',body:'Mẫu Liễu Hạnh khép lại Túi Ngọc Vân Hương khi màn sương độc cuối cùng tan biến trên Đầm Giao Long. Khắp các ngôi đền từ Phủ Giầy đến Tây Hồ, tiếng đàn nguyệt và hương sen lan tỏa dịu dàng, báo hiệu một mùa thái hòa mới trên khắp nhân gian.'},
 guard:{title:'Núi giữ làng',quote:'“Sóng dữ đến đâu cũng vỡ trước vách đá; yêu tà mạnh mấy cũng khuất phục trước lòng kiên định.”',body:'Sơn Tinh đặt Trấn Sơn Ấn lên đỉnh Ba Vì, thu lại muôn lớp khiên đá đã che chở suốt bốn hồi chiến dịch. Non xanh nước biếc trở về vẻ tĩnh lặng muôn thuở, và câu chuyện về vị Sơn Thánh bất bại lại được người đời truyền tụng bên bếp lửa mỗi đêm đông.'},
 ice:{title:'Dòng nước trở về',quote:'“Sóng lớn không chỉ phá bờ; nước còn nuôi ruộng lúa và đưa người về bến.”',body:'Thủy Tinh vung Thủy Long Hàn Lệnh làm lắng dịu cơn cuồng nộ cuối cùng nơi Đầm Giao Long. Mọi thủy quái từ Biển Đông đến Long Uyên đều cúi đầu quy phục, còn vị Hải Triều Long Thần lặng lẽ quay về thủy cung với chiến tích lẫy lừng lưu danh Bảng Vàng.'},
 talisman:{title:'Bến sông sáng đèn',quote:'“Một gậy tre, một nón lá, đi qua bốn cõi yêu ma mà lòng vẫn nhẹ như mây sông Hồng.”',body:'Chử Đồng Tử mỉm cười cất Thần Trượng Kỳ Duyên vào tay áo. Những món bảo vật điểm hóa dọc đường nay tỏa sáng rực rỡ giữa bến sông Tự Nhiên — nơi chàng cùng Tiên Dung lại thả đèn hoa đăng, khép lại một hành trình kỳ diệu khắp cõi đất Việt.'}
};
function renderHeroEpilogue(r){
 const sec=sectFor(r.sectId),ep=HERO_EPILOGUES[r.sectId]||HERO_EPILOGUES.sword;
 return `<div class="epilogue-card"><img src="Assets/mc/face/${sec.art}.webp" alt="${esc(sec.name)}"><div class="epilogue-copy"><span class="eyebrow">✦ ĐOẠN KẾT HUYỀN THOẠI · ${esc(sec.title.toUpperCase())}</span><h3>${esc(ep.title)}</h3><p class="epilogue-quote">${esc(ep.quote)}</p><p>${esc(ep.body)}</p></div></div>`;
}
const DEFAULT_GHOSTS=[
 {id:'preset_giong_t1',preset:true,name:'Hồn Ảnh Thánh Gióng · T1',sectId:'sword',sect:'Thánh Gióng',region:1,ascension:0,difficulty:'normal',rank:4,bagW:7,bagH:6,hpMax:158,atk:22,def:8,crit:.18,qi:10,gifts:['bamboo','drum'],items:[
  {uid:'gh1_1',id:'sect_sword_scabbard',x:0,y:0,rot:0,upgraded:true,enchant:'pierce'},
  {uid:'gh1_2',id:'blood_blade',x:1,y:0,rot:0,upgraded:false,enchant:'drain'},
  {uid:'gh1_3',id:'spring_pill',x:2,y:0,rot:0,upgraded:false},
  {uid:'gh1_4',id:'gather_jade',x:2,y:1,rot:0,upgraded:false},
  {uid:'gh1_5',id:'iron_armor',x:3,y:0,rot:0,upgraded:false}
 ],at:'Huyền thoại'},
 {id:'preset_llq_t2',preset:true,name:'Hồn Ảnh Lạc Long Quân · T2',sectId:'fire',sect:'Lạc Long Quân',region:2,ascension:1,difficulty:'normal',rank:6,bagW:7,bagH:6,hpMax:210,atk:28,def:11,crit:.22,qi:14,gifts:['ember_core','lamp'],items:[
  {uid:'gh2_1',id:'sect_fire_cauldron',x:0,y:0,rot:0,upgraded:true,enchant:'fire'},
  {uid:'gh2_2',id:'fire_talisman',x:2,y:0,rot:0,upgraded:true},
  {uid:'gh2_3',id:'fire_fox',x:3,y:0,rot:0,upgraded:false},
  {uid:'gh2_4',id:'five_orb',x:3,y:1,rot:0,upgraded:false},
  {uid:'gh2_5',id:'cloud_robe',x:0,y:2,rot:0,upgraded:false}
 ],at:'Huyền thoại'}
];
function getHallGhosts(){syncMeta();const saved=state.meta.hallOfFame||[];return saved.length?saved:DEFAULT_GHOSTS;}
function recordGhostSnapshot(r){
 syncMeta();
 const s=stats();
 const snap={
  id:'gh_'+Date.now().toString(36)+'_'+Math.random().toString(36).slice(2,6),
  name:r.sect+' · T'+r.region+(r.ascension?' TK'+r.ascension:''),
  sectId:r.sectId,sect:r.sect,region:r.region,ascension:r.ascension||0,difficulty:r.difficulty||'normal',
  rank:r.rank||0,bagW:r.bagW||7,bagH:r.bagH||6,hpMax:s.hpMax,atk:s.atk,def:s.def,crit:s.crit,qi:s.qi,
  gifts:clone(r.gifts||[]),
  items:r.items.map(it=>({uid:it.uid,id:it.id,x:it.x,y:it.y,rot:it.rot||0,upgraded:!!it.upgraded,blessed:!!it.blessed,enchant:it.enchant||null})),
  at:new Date().toISOString().slice(0,10)
 };
 state.meta.hallOfFame=state.meta.hallOfFame||[];
 state.meta.hallOfFame.unshift(snap);
 state.meta.hallOfFame=state.meta.hallOfFame.slice(0,12);
}
function openHallOfFame(){
 syncMeta();
 const list=getHallGhosts(),hasCustom=(state.meta.hallOfFame||[]).length>0;
 const r=current(),canDuel=r&&r.phase!=='battle'&&!state.pending;
 const body=`<div class="ach-summary"><span>${hasCustom?'Đã lưu <b>'+list.length+'</b> đội hình thắng trận':'Chưa có bản ghi cá nhân · Đang hiện <b>2 Hồn Ảnh Mẫu</b>'}</span><span>Thắng Đấu thử: <b>${state.meta.ghostWins||0} ⚔</b></span></div><p class="subcopy" style="margin:6px 0 10px">Mỗi lần đánh bại trùm Tầng sẽ tự động lưu hành trang, Bảo vật và Ấn Chú vào Bảng Vàng. Bạn có thể <b>Đấu thử</b> giao hữu an toàn (không mất máu hay Thuốc thật) để thử sức đội hình hiện tại!</p><div class="hall-list">${list.map(g=>{
  const sec=sectFor(g.sectId);
  const relicNames=(g.gifts||[]).filter(k=>gifts[k]).map(k=>gifts[k][0]);
  const encCnt=(g.items||[]).filter(i=>i.enchant).length,upCnt=(g.items||[]).filter(i=>i.upgraded).length;
  return `<div class="hall-card"><img src="Assets/mc/face/${sec.art}.webp" alt="${esc(g.sect)}"><div class="hall-info"><div class="hall-head"><b>${esc(g.name)}</b><span class="hall-tag">${g.preset?'MẪU':'HỒI '+g.region}${g.ascension?' · ⚡TK'+g.ascension:''}</span></div><small>♥ ${g.hpMax} · ⚔ ${g.atk} · 🛡 ${g.def} · 🎒 ${g.items.length} món${upCnt?' · '+upCnt+' đồ +1':''}${encCnt?' · '+encCnt+' Ấn':''}</small>${relicNames.length?`<small class="hall-relics">◆ ${esc(relicNames.slice(0,4).join(' · '))}</small>`:''}</div><div class="hall-actions"><button type="button" class="activity-btn hall-duel-btn" data-duel-ghost="${esc(g.id)}" ${canDuel?'':'disabled'}>⚔ Đấu</button>${!g.preset?`<button type="button" class="small-action muted-action" data-del-ghost="${esc(g.id)}" title="Xóa bản ghi">✕</button>`:''}</div></div>`;
 }).join('')}</div>`;
 showModal('👑 Bảng vàng · Đấu thử',body,[{label:'Đóng'}]);
 $('modal-body').querySelectorAll('[data-duel-ghost]').forEach(b=>b.onclick=()=>startGhostDuel(b.dataset.duelGhost));
 $('modal-body').querySelectorAll('[data-del-ghost]').forEach(b=>b.onclick=()=>{state.meta.hallOfFame=(state.meta.hallOfFame||[]).filter(x=>x.id!==b.dataset.delGhost);save();openHallOfFame();});
}
function startGhostDuel(ghostId){
 const r=current();if(!r||r.phase==='battle'||state.pending){toast('Hãy hoàn thành thao tác hiện tại trước khi Đấu thử.');return;}
 const g=getHallGhosts().find(x=>x.id===ghostId);if(!g)return;
 const sec=sectFor(g.sectId);
 r.ghostReturn={phase:r.phase,hp:r.hp,enemy:r.enemy?clone(r.enemy):null,combat:r.combat?clone(r.combat):null,battleStarted:!!r.battleStarted,round:r.round||0,potions:clone(r.potions||[])};
 r.hp=stats().hpMax;
 r.enemy={
  name:'Thú tập trận',kind:'Mô phỏng hành trang',sect:g.sect,sectId:g.sectId,ghost:true,ghostId:g.id,
  art:'cultist',human:true,sprite:'Assets/mc/MapSprites/mc-map-'+String(sec.art).padStart(2,'0')+'.webp',portrait:'Assets/mc/face/'+sec.art+'.webp',
  maxHp:g.hpMax,hp:g.hpMax,atk:g.atk,def:g.def,crit:g.crit||.05,qi:g.qi||0,
  items:clone(g.items||[]),gifts:clone(g.gifts||[]),bagW:g.bagW||7,bagH:g.bagH||6,gold:0,
  desc:'Bóng Ma lưu giữ từ Bảng Vàng ('+(g.items?.length||0)+' trang bị, '+(g.gifts?.length||0)+' Bảo vật).'
 };
 Object.assign(r.enemy,trainingAppearance());r.phase='battle';r.combat=null;r.battleStarted=false;r.round=0;
 hideModal();playCue('boss');
 ledger('⚔ Khai chiến Đấu thử giao hữu với '+g.name+'!','good');
 startAutoBattle();
}
const ENCHANTS={
 fire:{id:'fire',name:'Ấn Hỏa',icon:'🔥',color:'#ff7b3b',desc:'Mỗi lần kích hoạt gieo thêm +2 tầng Hỏa Diễm.'},
 poison:{id:'poison',name:'Ấn Độc',icon:'☠',color:'#6cd97c',desc:'Mỗi lần kích hoạt gieo thêm +2 tầng Độc.'},
 drain:{id:'drain',name:'Ấn Huyết',icon:'🩸',color:'#e05a65',desc:'Hút thêm +20% máu trên sát thương (hoặc hồi +5 HP cho đồ hỗ trợ).'},
 pierce:{id:'pierce',name:'Ấn Phá Giáp',icon:'⚔',color:'#8cb4ff',desc:'Tăng +30% xuyên thủ (hoặc +5 khiên cho đồ hỗ trợ).'}
};
const ASCENSION_DESCS=[
 'Tiêu chuẩn · Không có hiệu ứng Thiên Kiếp.',
 'TK 1: Kẻ địch +10% HP · +10% Điểm tài thưởng.',
 'TK 2: Kẻ địch +10% Công.',
 'TK 3: Giá mua sắm tại Chợ đắt hơn +20%.',
 'TK 4: Khởi hành ít hơn 10 đồng.',
 'TK 5: trùm mở Cuồng Hóa sớm hơn (≤65% HP).',
 'TK 6: Khởi hành dính sẵn 1 Vật Nguyền trong túi.',
 'TK 7: Nghỉ tại Suối hồi ít hơn 10% máu.',
 'TK 8: Tinh Anh & trùm +20% HP bổ sung.',
 'TK 9: Khởi hành mất 10% Máu tối đa.',
 'TK 10: Yêu Vương Thiên Kiếp · Địch +15% Công & +100% Điểm tài!'
];
function unlockedAscension(){return Math.min(10,Math.max(state.meta.maxAscension||0,(state.meta.clears||0)>0||(state.meta.maxFloor||1)>=2?1:0));}
const ACHIEVEMENTS=[
 {id:'first_clear',name:'Sơ Xuất Mao Lư',desc:'Đánh bại Hồ Tinh tại Hồ Tây ở tầng 1.',reward:15,check:(m,r)=>m.clears>=1},
 {id:'abyss_walker',name:'Thám Hiểm Cửu U',desc:'Đánh bại yêu vương ở tầng 2.',reward:25,check:(m,r)=>m.maxFloor>=3},
 {id:'tower_5',name:'Qua năm cửa ải',desc:'Đạt tới Tầng 5 – Qua bốn miền truyền thuyết.',reward:50,check:(m,r)=>m.maxFloor>=5},
 {id:'master_forger',name:'Ghép Đồ Đại Sư',desc:'Tự động ghép đồ trang bị thành công 3 lần.',reward:15,check:(m,r)=>(m.forgeCount||0)>=3},
 {id:'mythic_craft',name:'Báu vật Xuất Thế',desc:'Ghép đồ thành công ít nhất 1 Báu vật bậc Mythic.',reward:30,check:(m,r)=>(m.mythicCrafted||0)>=1||(r&&r.items.some(i=>itemDef(i.id)?.rarity==='mythic'))},
 {id:'golden_core',name:'Tiếng vang trong làng',desc:'Đạt bậc Dũng sĩ trở lên.',reward:30,check:(m,r)=>r&&r.rank>=6},
 {id:'rival_slayer',name:'Gặp người hiền',desc:'Mở khóa thêm 5 nhân vật.',reward:20,check:(m,r)=>SECTS.slice(1).every((_,i)=>heroOpen(i+1))},
 {id:'full_bag',name:'Hành Trang Viên Mãn',desc:'Lấp đầy ít nhất 36 ô trong túi hành trang.',reward:20,check:(m,r)=>r&&r.items.reduce((n,i)=>n+shapeOf(i).length,0)>=36},
 {id:'hard_clear',name:'Nghịch Thiên Cải Mệnh',desc:'Thông quan bất kỳ tầng nào ở độ khó Thử thách.',reward:35,check:(m,r)=>r&&r.phase==='victory'&&r.difficulty==='hard'},
 {id:'sect_master',name:'Bách Gia Tranh Minh',desc:'Thông quan ít nhất 3 môn phái khác nhau.',reward:30,check:(m,r)=>(m.clearedSects||[]).length>=3}
];
function checkAchievements(){syncMeta();const m=state.meta,r=current();m.achievements=m.achievements&&typeof m.achievements==='object'?m.achievements:{};let newly=[];for(const a of ACHIEVEMENTS){if(m.achievements[a.id])continue;if(a.check(m,r)){m.achievements[a.id]=true;m.dao+=a.reward;newly.push(a);}}if(newly.length){playCue('unlock');const last=newly[newly.length-1];toast('Thành tựu: '+last.name+' (+'+last.reward+' điểm)!');if(r)ledger('Mở khóa thành tựu '+last.name+' · +'+last.reward+' Điểm tài.','good');}}
function openAchievements(){syncMeta();const m=state.meta,unlocked=ACHIEVEMENTS.filter(a=>m.achievements?.[a.id]).length;showModal('Thành Tựu Giang Hồ',`<div class="ach-summary"><span>Đã mở khóa <b>${unlocked} / ${ACHIEVEMENTS.length}</b> thành tựu</span><span>Điểm tài: <b>${m.dao} ✧</b></span></div><div class="ach-list">${ACHIEVEMENTS.map(a=>{const ok=!!m.achievements?.[a.id];return `<div class="ach-row ${ok?'unlocked':''}"><div><b>${ok?'✦ ':''}${esc(a.name)}</b><small>${esc(a.desc)}</small></div><span class="ach-reward">${ok?'Đã nhận':'+'+a.reward+' điểm'}</span></div>`;}).join('')}</div>`,[{label:'Đóng'}]);}
const floorModDef=id=>FLOOR_MODS.find(x=>x.id===id)||null;
const rollFloorMod=region=>region>=3?FLOOR_MODS[Math.floor(Math.random()*FLOOR_MODS.length)].id:null;
const state={meta:{dao:0,atkBonus:0,hpBonus:0,skills:{},maxFloor:1,lastHeirloom:null,runs:0,best:0,hallOfFame:[],ghostWins:0},run:null,pending:null,pendingSource:null,selected:null,drag:null,suppressClick:false,battleTimer:null,battleSpeed:1,battlePaused:false,toastTimer:null,setupPending:false};
const skillDef=id=>SKILL_TREE.find(x=>x.id===id);
function syncMeta(){const m=state.meta;m.knownRecipes??=[];m.skills=m.skills&&typeof m.skills==='object'&&!Array.isArray(m.skills)?m.skills:{};if(m.skills.atk===undefined)m.skills.atk=Number.isInteger(m.atkLv)?m.atkLv:Math.floor((m.atkBonus||0)/2);if(m.skills.hp===undefined)m.skills.hp=Number.isInteger(m.hpLv)?m.hpLv:Math.floor((m.hpBonus||0)/15);if(m.skills.gold===undefined&&Number.isInteger(m.goldLv))m.skills.gold=m.goldLv;if(m.skills.shop===undefined&&Number.isInteger(m.shopLv))m.skills.shop=m.shopLv;for(const s of SKILL_TREE){m.skills[s.id]=Math.max(0,Math.min(s.max,Number.isInteger(m.skills[s.id])?m.skills[s.id]:0));}m.atkBonus=m.skills.atk;m.hpBonus=m.skills.hp*9;m.maxFloor=Math.max(1,Number.isInteger(m.maxFloor)?m.maxFloor:(m.innerClears?3:m.clears?2:1));if(m.lastHeirloom&&!itemDef(m.lastHeirloom))m.lastHeirloom=null;m.hallOfFame=Array.isArray(m.hallOfFame)?m.hallOfFame:[];m.ghostWins=Number.isInteger(m.ghostWins)?m.ghostWins:0;}
function metaLv(id){syncMeta();return state.meta.skills[id]||0;}
function skillReqMet(id){const s=skillDef(id);if(!s||!s.req)return true;return metaLv(s.req.id)>=s.req.lv;}
function upgradeCost(id){const s=skillDef(id);if(!s)return Infinity;const lv=metaLv(id);return lv>=s.max?Infinity:s.base+lv*s.step;}
function daoGainMult(){return 1+metaLv('dao_greed')*.2;}
function forgeCost(){return Math.max(2,6-metaLv('forge_master')*2);}
const esc=s=>String(s).replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
const itemDef=id=>ITEMS.find(x=>x.id===id);
const itemImage=id=>ITEM_IMAGES[id]||null;
const ITEM_FILTERS={spring_pill:'hue-rotate(95deg) saturate(1.25)',burst_pill:'hue-rotate(275deg) saturate(1.2)',blue_bird:'hue-rotate(190deg) saturate(1.15)',purple_ring:'hue-rotate(245deg) saturate(1.1)',blood_ring:'hue-rotate(315deg)',mid_stone:'hue-rotate(180deg) saturate(1.1)',ice_manual:'hue-rotate(175deg) saturate(1.25)'};
const itemImageStyle=id=>ITEM_FILTERS[id]?` style="filter:${ITEM_FILTERS[id]}"`:'';
const ITEM_ART_CONTAIN=new Set(ITEMS.map(it=>it.id));
const makeItem=id=>({uid:'it_'+Math.random().toString(36).slice(2,10),id,x:0,y:0,rot:0});
const current=()=>state.run;
const DIFFICULTIES={easy:{label:'Nhập môn',scale:.82,reward:.75,desc:'Địch yếu hơn · phù hợp làm quen'},normal:{label:'Tiêu chuẩn',scale:1,reward:1,desc:'Cân bằng cơ hội và nguy hiểm'},hard:{label:'Thử thách',scale:1.2,reward:1.5,desc:'Địch mạnh hơn · nhiều Điểm tài'}};
const difficulty=r=>DIFFICULTIES[r?.difficulty]||DIFFICULTIES.normal;
const INNER_LABELS={0:'Cửa rừng',1:'Hồ Ly Cốc',2:'Ngọc Thạch Lâm',3:'Phong Lôi Nhai',4:'Chợ phiên',5:'Băng Suối',6:'Thiên Hỏa Động',7:'Tàn Thành',8:'Vạn Yêu Lâm',9:'Huyền Long Đàm',10:'Truyền Thừa Điện'};
const regionName=r=>trail(r)?landFor(r.nodes)[0]:!r||r.region<=1?'Thanh Vân Sơn Hà':r.region===2?'Thung lũng mù sương':'Qua bốn miền truyền thuyết · Tầng '+r.region;
const nodeLabel=(id,r=current())=>r?.nodes?.find(n=>n.id===id)?.label||MAP_LABELS[id];
function initJourney(r){r.reserve??=[];r.npcPromises??={};if(r.phase==="merchant"&&!r.pocketShop)pocketStock(r);r.region=Math.max(1,Math.floor(Number(r.region)||1));r.difficulty=DIFFICULTIES[r.difficulty]?r.difficulty:'normal';r.report=Object.assign({wins:0,duels:0,damage:0,taken:0,healing:0,loot:0,spent:0,battles:0},r.report||{});r.eventSeen??=[];r.routeHistory??=[];r.potions??=[];r.rerollsLeft??=metaLv('reroll');r.reviveUsed=!!r.reviveUsed;if(r.region>=3&&!floorModDef(r.floorMod))r.floorMod=rollFloorMod(r.region);if(r.region<3)r.floorMod=null;state.meta.history??=[];state.meta.clears??=0;state.meta.innerClears??=0;syncMeta();return r;}
function ledger(text,type='muted'){addLog(text,type);const r=current();r.journal??=[];r.journal.unshift({text,type,at:nodeLabel(r.currentNode)});r.journal=r.journal.slice(0,70);}
function heroRecord(id){const m=state.meta;if(!m.heroRecords||typeof m.heroRecords!=='object'||Array.isArray(m.heroRecords))m.heroRecords={};const old=m.heroRecords[id]??{};const record={best:Math.max(0,Number(old.best)||0),challenge:Math.max(0,Number(old.challenge)||0),hard:!!old.hard};
 for(const h of m.history||[]){if(h.sect!==sectFor(id).name||h.result!=='victory')continue;record.best=Math.max(record.best,h.region||0);if(h.region>=4){record.challenge=Math.max(record.challenge,h.ascension||0);if(h.difficulty==='hard')record.hard=true;}}
 m.heroRecords[id]=record;return record;}
function heroRecordLabel(id){const rec=heroRecord(id);return rec.best>=4?'Đã tìm đủ bốn dấu thiêng'+(rec.hard?' · Vượt Thử thách':'')+(rec.challenge?' · Bậc '+rec.challenge:''):rec.best?'Đã vượt Hồi '+rec.best:'Chưa vượt hồi nào';}
function masteryBook(){showModal('Dấu ấn hành trình','<div class="mastery-grid">'+SECTS.map((h,i)=>{const rec=heroRecord(h.id);return '<article><img src="Assets/mc/face/'+h.art+'.webp" alt=""><div><b>'+esc(h.name)+'</b><small>'+esc(heroOpen(i)?heroRecordLabel(h.id):unlockTasks[h.id])+'</small><div class="mastery-seals">'+[1,2,3,4].map(k=>'<span class="'+(rec.best>=k?'won':'')+'">'+(rec.best>=k?'✓':k)+'</span>').join('')+'</div></div></article>';}).join('')+'</div>',[{label:'Đóng'}]);}
function endRecord(won,earned){const r=initJourney(current());if(r.recorded)return;r.recorded=true;if(won){const hr=heroRecord(r.sectId);hr.best=Math.max(hr.best,r.region);if(r.region>=4){hr.challenge=Math.max(hr.challenge,r.ascension||0);if(r.difficulty==='hard')hr.hard=true;}state.meta.clears++;if(r.region>=2)state.meta.innerClears++;state.meta.clearedSects??=[];if(!state.meta.clearedSects.includes(r.sectId))state.meta.clearedSects.push(r.sectId);}const reached=won?r.region+1:r.region;state.meta.maxFloor=Math.max(state.meta.maxFloor||1,reached);const bestGear=r.items.filter(i=>!['stone','curse'].includes(itemDef(i.id)?.cat)).sort((a,b)=>priceOf(b.id)-priceOf(a.id))[0];if(bestGear)state.meta.lastHeirloom=bestGear.id;const rec={journey:r.journey,region:r.region,sect:r.sect,difficulty:r.difficulty,ascension:r.ascension||0,result:won?'victory':'defeat',earned,steps:r.completed.length-1,maxSteps:routeLength(r),rank:r.rank,gold:r.gold,hp:Math.ceil(r.hp),items:r.items.map(i=>i.id),route:r.visited.map(i=>nodeLabel(i)),report:clone(r.report)};state.meta.history.unshift(rec);state.meta.history=state.meta.history.slice(0,40);if(won)recordGhostSnapshot(r);}
function advanceInner(){resetReserveCredit();const r=current();if(r.phase!=='victory')return;if(state.pending)return;r.routeHistory.push({region:r.region,trail:trail(r)?.name||'Đường cũ',path:r.visited.map(i=>nodeLabel(i))});r.region++;r.mapForesight=false;r.floorMod=rollFloorMod(r.region);r.nodes=makeMap(r.region,r.nodes);r.currentNode=0;r.activeNode=null;r.selectedNode=1;r.visited=[0];r.completed=[0];r.phase='map';r.enemy=null;r.combat=null;r.round=0;r.battleStarted=false;r.rewardResume=false;r.rewardOptions=[];r.shop=[];r.event=null;r.rivals=null;r.claims={};r.recorded=false;r.rerollsLeft=metaLv('reroll');r.report={wins:0,duels:0,damage:0,taken:0,healing:0,loot:0,spent:0,battles:0};const healPct=Math.min(.95,.5+metaLv('floor_heal')*.15);r.hp=Math.min(stats().hpMax,r.hp+Math.ceil(stats().hpMax*healPct));state.selected=null;const mod=floorModDef(r.floorMod);ledger('Tiến lên Tầng '+r.region+' ('+regionName(r)+'). Hồi '+Math.round(healPct*100)+'% HP tối đa.'+(mod?' Luật tầng: '+mod.name+'.':''),'good');save();render();toast('Đã bước lên Tầng '+r.region+(mod?' · '+mod.name:'')+'!');}

function clone(o){return JSON.parse(JSON.stringify(o));}
const shapeCache=new Map();function shapeOf(item){const shape=itemDef(item.id).shape,rot=((item.rot||0)%4+4)%4,key=shape+':'+rot;if(shapeCache.has(key))return shapeCache.get(key);let a=SHAPES[shape].map(p=>p.slice());for(let r=0;r<rot;r++){const maxY=Math.max(...a.map(p=>p[1]));a=a.map(([x,y])=>[maxY-y,x]);}shapeCache.set(key,a);return a;}
function dimsOf(shape){return {w:Math.max(...shape.map(p=>p[0]))+1,h:Math.max(...shape.map(p=>p[1]))+1};}
function occupied(items,ignore){const m=new Set();items.forEach(it=>{if(it.uid!==ignore)shapeOf(it).forEach(([x,y])=>m.add(`${it.x+x},${it.y+y}`));});return m;}
function canPlace(item,x,y,items=current().items,ignore=item.uid,w=bagW(),h=bagH(),mask=current()?.bagMask){const s=shapeOf(item),d=dimsOf(s),occ=occupied(items,ignore);if(!Number.isInteger(x)||!Number.isInteger(y)||x<0||y<0||x+d.w>w||y+d.h>h)return false;return s.every(([dx,dy])=>(!mask||mask[(y+dy)*w+x+dx]!=='0')&&!occ.has(`${x+dx},${y+dy}`));}
function firstFit(item,items=current().items){for(let y=0;y<bagH();y++)for(let x=0;x<bagW();x++)if(canPlace(item,x,y,items,item.uid))return{x,y};return null;}
function repairBagLayout(r){
 const items=Array.isArray(r.items)?r.items:[],w=r.bagW||7,h=r.bagH||6;
 const tryLayout=(order,preserve)=>{
  const placed=[],positions=new Map();
  for(const it of order){
   const ox=Number.isFinite(Number(it.x))?Number(it.x):0,oy=Number.isFinite(Number(it.y))?Number(it.y):0,or=((Number(it.rot)||0)%4+4)%4;
   let pos=null;
   if(preserve){const candidate={...it,rot:or};if(canPlace(candidate,ox,oy,placed,it.uid,w,h,r.bagMask||null))pos={x:ox,y:oy,rot:or};}
   const rotations=[or,(or+1)%4,(or+2)%4,(or+3)%4];
   for(const rot of rotations){if(pos)break;const candidate={...it,rot};
    for(let y=0;y<h&&!pos;y++)for(let x=0;x<w&&!pos;x++)if(canPlace(candidate,x,y,placed,it.uid,w,h,r.bagMask||null))pos={x,y,rot};
   }
   if(!pos)return null;
   const placedItem={...it,x:pos.x,y:pos.y,rot:pos.rot};placed.push(placedItem);positions.set(it.uid,pos);
  }
  return positions;
 };
 let positions=tryLayout(items,true);
 if(!positions){const ordered=[...items].sort((a,b)=>shapeOf(b).length-shapeOf(a).length);positions=tryLayout(ordered,false);}
 if(!positions)return false;
 let moves=0;for(const it of items){const pos=positions.get(it.uid);if(pos&&(it.x!==pos.x||it.y!==pos.y||it.rot!==pos.rot))moves++;Object.assign(it,pos);}
 r.items=items;r.bagLayoutVersion=2;r.layoutRepairCount=(r.layoutRepairCount||0)+moves;return moves;
}
function adjacent(a,b){for(const [ax,ay] of shapeOf(a))for(const [bx,by] of shapeOf(b))if(Math.abs(a.x+ax-b.x-bx)+Math.abs(a.y+ay-b.y-by)===1)return true;return false;}
const SECTS=[
{id:'sword',name:'Thánh Gióng',title:'Phù Đổng Thiên Vương',basicName:'Thiết bổng quật kích',desc:'Phù Đổng Thiên Vương · Vũ khí kiếm/bổng +15% sát thương, +2 công kích.',art:0,items:['blood_blade', 'wood_armor', 'gather_jade'],cats:['sword','scroll']},
{id:'fire',name:'Lạc Long Quân',title:'Cha Rồng',basicName:'Long hỏa trảo',desc:'Cha Rồng · Lửa +25% sát thương, +1 giây thiêu đốt.',art:1,items:['feng_sword', 'fire_talisman', 'gather_jade'],cats:['sword','talisman'],element:'fire'},
{id:'alchemy',name:'Mẫu Liễu Hạnh',title:'Vân Hương Thánh Mẫu',basicName:'Kim liên điểm kích',desc:'Vân Hương Thánh Mẫu · Hiệu quả hồi phục +30%, +20 máu tối đa.',art:2,items:['feng_sword', 'fire_talisman', 'bronze_cauldron'],cats:['pill','cauldron','talisman']},
{id:'guard',name:'Sơn Tinh',title:'Tản Viên Sơn Thánh',basicName:'Tản Viên chấn kích',desc:'Tản Viên Sơn Thánh · Khiên +25%, +2 phòng ngự, +12 máu tối đa.',art:3,items:['feng_sword', 'iron_armor', 'diamond_talisman'],cats:['armor','talisman','beast']},
{id:'ice',name:'Thủy Tinh',title:'Hải Triều Long Thần',basicName:'Hàn triều kích',desc:'Hải Triều Long Thần · Băng Thủy +30% sát thương, +2 phòng ngự.',art:4,items:['feng_sword', 'cold_pendant', 'ice_manual'],cats:['scroll','jade'],element:'water'},
{id:'talisman',name:'Chử Đồng Tử',title:'Người con bãi Tự Nhiên',basicName:'Thần trượng điểm pháp',desc:'Người con bãi Tự Nhiên · Bùa chú tiêu hao ít hơn 1 thể lực, +5 thể lực, +10 máu tối đa.',art:5,items:['fire_talisman', 'thunder_talisman', 'gather_jade'],cats:['talisman','formation','jade']}
];
const RANKS=[{name:'Chân đất',need:0},{name:'Dân binh',need:4,cost:5},{name:'Lính làng',need:9,cost:8},{name:'Đội trưởng',need:15,cost:12},{name:'Cai đội',need:23,cost:16},{name:'Quân tiên phong',need:32,cost:20},{name:'Dũng sĩ',need:43,cost:25},{name:'Võ tướng',need:56,cost:30},{name:'Đại tướng',need:72,cost:36},{name:'Anh hùng',need:92,cost:44}];
function sectFor(id){return SECTS.find(s=>s.id===id||s.name===id)||SECTS[0];}
function bagW(){return current()?.bagW||7;} function bagH(){return current()?.bagH||6;}
function progression(r){initJourney(r);r.sectId=sectFor(r.sectId||r.sect).id;r.sect=sectFor(r.sectId).name;r.bagW??=7;r.bagH??=6;if(!validBag(r))throw Error('Kích thước túi không hợp lệ');r.exp=r.exp??Math.max(0,(r.completed.length-1)*3);r.rank=Math.max(0,Math.min(RANKS.length-1,r.rank||0));return r;}
function stats(){const r=current();const s=buildStats(r.items,state.meta.atkBonus,state.meta.hpBonus,r.sectId,r.rank,metaLv('limit_break'));if(r.giongGrowth){s.atk+=r.giongGrowth*2;s.hpMax+=r.giongGrowth*10;}if(r.pledge)s.hpMax=Math.max(1,s.hpMax-15);if(r.hpPenaltyPct)s.hpMax=Math.max(20,Math.round(s.hpMax*(1-Math.min(.5,r.hpPenaltyPct))));s.def+=metaLv('steady');s.crit=Math.min(1,s.crit+.03*metaLv('sight'));return s;}
function cultivate(amount){const r=current();r.exp=(r.exp||0)+amount;}
function breakthrough(){resetReserveCredit();const r=current(),next=RANKS[r.rank+1];if(r.phase==='battle'||state.pending||['defeat','victory'].includes(r.phase)||!next)return;if(r.exp<next.need||r.gold<next.cost){toast('Chưa đủ kinh nghiệm hoặc đồng.');return;}const old=stats().hpMax;r.gold-=next.cost;r.report.spent+=next.cost;r.rank++;r.hp=Math.min(stats().hpMax,r.hp+stats().hpMax-old);ledger('Lên bậc '+next.name+' · -'+next.cost+' đồng.','good');save();render();toast('Lên bậc thành công · '+next.name);}
// A rectangular legacy bag remains untouched until the first frame is fitted.
const START_BAGS=[[5,4],[5,5],[6,5]];
const FRAMES=[
 {name:'Vuông',price:7,shape:['11','11']},
 {name:'Góc L',price:5,shape:['10','11']},
 {name:'Dải dài',price:6,shape:['1111']},
 {name:'Chữ T',price:6,shape:['111','010']},
 {name:'Túi lớn',price:11,shape:['111','111']},
 {name:'Ô lẻ',price:3,shape:['1']}
];
// One record per sewn pocket: equal colours never join their bonus areas.
const POCKETS=[
 ['Vải','Thường','#c9ac80',0,0,[5,1,2,0,3,4],'Thêm chỗ chứa đồ.'],
 ['Kiếm','Hiếm','#eeaa7a',6,12,[2,4,0],'Vũ khí +10% sát thương kỹ năng.'],
 ['Thể lực','Hiếm','#6cdcd6',6,12,[1,0,5],'Có đồ bên trong: hồi thêm 1 khí mỗi 3 giây.'],
 ['Thuốc','Hiếm','#a8e580',6,12,[1,0,5],'Hồi máu từ kỹ năng +20%.'],
 ['Hộ Pháp','Hiếm','#86bbff',6,12,[0,4,3],'Khiên từ kỹ năng +15%.'],
 ['Phù Chú','Hiếm','#ffdc68',7,10,[2,1,0],'Mỗi lần dùng phù tốn ít hơn 1 khí.'],
 ['Thú Thiêng','Hiếm','#e69fb7',7,10,[3,1,4],'Giảm 20% hồi chiêu của thú thiêng.'],
 ['Hỏa Linh','Hiếm','#ff7959',6,10,[2,3,0],'Thiêu đốt gây 6 thay vì 4 sát thương mỗi nhịp.'],
 ['Băng Linh','Hiếm','#9be8ff',7,9,[1,3,0],'Kỹ năng gây choáng kéo dài thêm 1 giây.'],
 ['Thời Gian','Sử thi','#c9a1ff',10,6,[0,2,4],'Hồi chiêu kỹ năng lặp lại giảm 10%.'],
 ['Tham Lam','Sử thi','#e4bf4c',9,6,[1,5,0],'Có đồ bên trong: +3 đồng mỗi trận thắng.'],
 ['Càn Khôn','Huyền thoại','#fc9bf6',16,3,[4,0],'Chỉ số và sức mạnh kỹ năng +15% (làm tròn lên), hồi chiêu lặp lại −10%.']
].map(([name,rarity,color,extra,weight,shapes,desc],kind)=>({kind,name:'Túi '+name,rarity,color,extra,weight,shapes,desc}));
function pocketPrice(o){return Math.max(1,FRAMES[o.shape].price+POCKETS[o.kind].extra-metaLv('needle'));}
function rollPockets(r){
 const mask=board(r).mask,fit=FRAMES.map((_,i)=>frameOptions(mask,i).length>0);
 const count=Math.random()<.5?3:4,out=[];
 let pool=POCKETS.slice(1);
 for(let k=0;k<count;k++){
  let p=POCKETS[0];
  if(k){
   let dice=Math.random()*pool.reduce((sum,t)=>sum+t.weight,0);
   p=pool.find(t=>(dice-=t.weight)<0)||pool[0];pool=pool.filter(t=>t!==p);
  }
  let choices=p.shapes.filter(i=>fit[i]);if(!choices.length)choices=p.shapes;
  const unused=choices.filter(i=>!out.some(o=>o.shape===i));
  if(unused.length)choices=unused;
  out.push({kind:p.kind,shape:choices[Math.floor(Math.random()*choices.length)],sold:false});
 }
 return out;
}
function pocketStock(r){
 if(r.phase!=='merchant')return [];
 return r.pocketShop??=rollPockets(r);
}
function pocketAt(r,i){return r?.pockets?.find(p=>p.cells.includes(i));}
function itemPocket(r,it){
 if(!r?.pockets?.length||!it||it===state.pending)return null;
 const cells=shapeOf(it).map(([x,y])=>(it.y+y)*9+it.x+x),p=pocketAt(r,cells[0]);
 return p&&cells.every(i=>p.cells.includes(i))?p:null;
}
function filledCount(r,kind){return (r.pockets||[]).filter(p=>p.kind===kind&&r.items.some(it=>itemPocket(r,it)===p)).length;}
function pocketEffect(r,it){
 const p=itemPocket(r,it);if(!p)return '';
 const a=ACTIVE[it.id],cat=itemDef(it.id).cat;
 return [false,cat==='sword'&&a?.damage,true,a?.heal,a?.shield,cat==='talisman'&&a?.cost,cat==='beast'&&a,a?.burn,a?.stun,a&&!a.once,true,true][p.kind]?POCKETS[p.kind].name:'';
}
function pocketInfo(r,it){
 const p=itemPocket(r,it);
 if(!p)return r.pockets?.some(x=>shapeOf(it).some(([a,b])=>x.cells.includes((it.y+b)*9+it.x+a)))?'Qua ranh giới túi · Không có hiệu ứng. ':'';
 const t=POCKETS[p.kind];return t.name+' · '+(!p.kind||pocketEffect(r,it)?t.desc:'Món này không phù hợp.')+' ';
}
function validPockets(r){
 const legal=o=>o&&Number.isInteger(o.kind)&&Number.isInteger(o.shape)&&POCKETS[o.kind]?.shapes.includes(o.shape);
 if(r.pocketShop!=null&&(!Array.isArray(r.pocketShop)||![3,4].includes(r.pocketShop.length)||!r.pocketShop.every(o=>legal(o)&&typeof o.sold==='boolean')||new Set(r.pocketShop.map(o=>o.kind)).size!==r.pocketShop.length))return false;
 if(r.pockets==null)return true;
 if(!Array.isArray(r.pockets)||r.pockets.length>34||!r.bagMask)return false;
 const taken=new Set();
 for(const p of r.pockets){
  if(!legal(p)||!Array.isArray(p.cells)||!p.cells.length||p.cells.length>6)return false;
  for(const i of p.cells){
   if(!Number.isInteger(i)||i<0||i>=54||taken.has(i)||r.bagMask[i]!==String(p.shape+2))return false;
   taken.add(i);
  }
  const x=Math.min(...p.cells.map(i=>i%9)),y=Math.min(...p.cells.map(i=>Math.floor(i/9)));
  const key=p.cells.map(i=>i-x-9*y).sort((a,b)=>a-b).join(',');
  if(![0,1,2,3].some(rot=>frameShape(p.shape,rot).flatMap((row,dy)=>[...row].flatMap((v,dx)=>v==='1'?[dy*9+dx]:[])).join(',')===key))return false;
 }
 return true;
}
function pocketStats(r,it){
 let raw=itemDef(it.id).stats||{};
 if(it.upgraded&&!ACTIVE[it.id]){
  raw=Object.fromEntries(Object.entries(raw).map(([key,v])=>{
   if(v<=0||key==='gold')return [key,v];
   if(key==='crit')return [key,Math.round((v+Math.max(.03,v*.25))*100)/100];
   if(key==='hp')return [key,v+Math.max(8,Math.round(v*.25))];
   return [key,v+Math.max(2,Math.round(v*.25))];
  }));
 }
 if(itemPocket(r,it)?.kind!==11)return raw;
 return Object.fromEntries(Object.entries(raw).map(([key,v])=>[key,v<=0?v:key==='crit'?v*1.15:Math.ceil(v*1.15-1e-8)]));
}
function itemSale(it){return pocketStats(current(),it).gold||salePrice(it.id);}
function pocketSkill(q,it,r){
 const p=itemPocket(r,it);if(!p)return q;
 const kind=p.kind,cat=itemDef(it.id).cat;
 const boost=(key,factor)=>{if(q[key])q[key]=Math.ceil(q[key]*factor-1e-8);};
 if(kind===1&&cat==='sword')boost('damage',1.1);
 if(kind===3)boost('heal',1.2);
 if(kind===4)boost('shield',1.15);
 if(kind===5&&cat==='talisman')q.cost=Math.max(0,q.cost-1);
 if(kind===7&&q.burn)q.burnDamage=6;
 if(kind===8&&q.stun)q.stun++;
 if(kind===11)for(const key of ['damage','heal','energy','shield','enemyPoison','buff','haste','burn','stun','bloodPact'])boost(key,1.15);
 if(!q.once&&(kind===9||kind===11||kind===6&&cat==='beast')){
  q.cd=Math.max(1,Math.round(q.cd*(kind===6?8:9))/10);
 }
 return q;
}
function pocketDelay(k,q){
 // Carry fractions between casts so fractional cooldowns survive whole-second ticks.
 const ticks=Math.round(q.cd*10)+(k.tenths||0);
 const wait=Math.ceil(ticks/10);k.tenths=ticks-wait*10;return wait;
}
function pocketWinnings(r,base){
 const bonus=3*filledCount(r,10);
 if(bonus)ledger('Túi Tham Lam · +'+bonus+' đồng (đã tính vào chiến lợi phẩm).','good');
 return base+bonus;
}
function pocketStyle(p,i){
 const color=POCKETS[p.kind].color;
 const sides=[[-9,'top'],[1,'right'],[9,'bottom'],[-1,'left']];
 return '--pocket:'+color+';'+sides.filter(([offset])=>!neighbors(i).includes(i+offset)||!p.cells.includes(i+offset)).map(([,side])=>'border-'+side+':2px solid '+color).join(';');
}
function capacity(r=current()){return r.bagMask?r.bagMask.replace(/0/g,'').length:r.bagW*r.bagH;}
function board(r){
 const dx=r.bagMask?0:Math.floor((9-r.bagW)/2),dy=r.bagMask?0:Math.floor((6-r.bagH)/2);
 const mask=r.bagMask||Array.from({length:54},(_,i)=>i%9>=dx&&i%9<dx+r.bagW&&Math.floor(i/9)>=dy&&Math.floor(i/9)<dy+r.bagH?'1':'0').join('');
 return {mask,dx,dy};
}
function neighbors(i){return [i-9,i+9,i%9?i-1:-1,i%9<8?i+1:-1].filter(j=>j>=0&&j<54);}
function validBag(r){
 const w=r.bagW??7,h=r.bagH??6;
 if(!validPockets(r))return false;
 if(r.bagMask==null)return [...START_BAGS,[6,6],[7,6],[8,6],[9,6]].some(([a,b])=>w===a&&h===b);
 const m=r.bagMask;
 if(w!==9||h!==6||typeof m!=='string'||!/^[0-7]{54}$/.test(m)||capacity(r)<20)return false;
 const seen=new Set([m.search(/[1-7]/)]);
 for(const i of seen)for(const j of neighbors(i))if(m[j]!=='0')seen.add(j);
 return seen.size===capacity(r);
}
function frameShape(id,rot){
 let rows=FRAMES[id].shape;
 for(let n=0;n<rot;n++)rows=Array.from(rows[0],(_,x)=>rows.map(row=>row[x]).reverse().join(''));
 return rows;
}
function framePlaces(mask,id,rot){
 const rows=frameShape(id,rot),cells=[];
 rows.forEach((row,y)=>[...row].forEach((c,x)=>{if(c==='1')cells.push(y*9+x)}));
 const choices=[];
 for(let y=0;y<=6-rows.length;y++)for(let x=0;x<=9-rows[0].length;x++){
  const at=cells.map(i=>i+x+y*9);
  if(at.every(i=>mask[i]==='0')&&at.some(i=>neighbors(i).some(j=>mask[j]!=='0')))choices.push(at);
 }
 return choices;
}
function frameOptions(mask,id){
 const seen=new Set(),opts=[];
 for(let rot=0;rot<4;rot++){
  const key=frameShape(id,rot).join('/');
  if(seen.has(key))continue;
  seen.add(key);const places=framePlaces(mask,id,rot);
  if(places.length)opts.push({rot,places});
 }
 return opts;
}
function bagOffer(r=current()){
 const full=capacity(r)===54;
 const sold=r.phase==='merchant'&&pocketStock(r).every(o=>o.sold);
 return {label:full?'Túi đã đủ 54 ô':sold?'Đã bán hết túi':'Chọn túi',disabled:full||sold||!!state.pending||r.phase!=='merchant'};
}
function buyPocket(r,slot,rot,at){
 if(r!==current()||!Number.isInteger(slot)||bagOffer(r).disabled)return false;
 const offer=pocketStock(r)[slot];if(!offer||offer.sold)return false;
 return attachFrame(r,offer.shape,rot,at,offer);
}
function attachFrame(r,id,rot,at,offer){
 if(r!==current()||bagOffer(r).disabled||!Number.isInteger(id)||!FRAMES[id]||!Number.isInteger(rot)||rot<0||rot>3||!Array.isArray(at))return false;
 const f=offer?{price:pocketPrice(offer),name:POCKETS[offer.kind].name}:FRAMES[id],{mask,dx,dy}=board(r);
 if(r.gold<f.price||!framePlaces(mask,id,rot).some(p=>p.length===at.length&&p.every((v,i)=>v===at[i])))return false;
 const next=[...mask];for(const i of at)next[i]=String(id+2);
 const items=r.items.map(it=>({...it,x:it.x+dx,y:it.y+dy})),bagMask=next.join('');
 if(!layoutIsValid(items,9,6,bagMask))return false;
 Object.assign(r,{items,bagMask,bagW:9,bagH:6});
 if(offer){offer.sold=true;(r.pockets??=[]).push({kind:offer.kind,shape:id,cells:at.slice()});}
 r.gold-=f.price;r.report.spent+=f.price;
 unlockHero('talisman','Gắn thêm khung túi');ledger('Gắn khung '+f.name+' · +'+at.length+' ô · -'+f.price+' đồng.','good');
 save();render();toast('Đã gắn khung '+f.name+' · '+capacity(r)+'/54 ô');return true;
}
function frameIcon(id,rot=0){
 const rows=frameShape(id,rot);
 return '<span class="pocket-icon" aria-hidden="true" style="--fw:'+rows[0].length+'">'+rows.join('').split('').map(c=>'<i class="p'+c+'"></i>').join('')+'</span>';
}
function frameRack(r,selected=-1){
 const {mask}=board(r),stock=pocketStock(r);
 return '<div class="pocket-rack typed-rack">'+stock.map((o,id)=>{
  const t=POCKETS[o.kind],fits=!o.sold&&frameOptions(mask,o.shape).length>0,count=FRAMES[o.shape].shape.join('').replace(/0/g,'').length;
  return `<button type="button" class="pocket-choice${o.sold?' sold-pocket':''}" style="--pocket:${t.color}" data-frame="${id}" aria-pressed="${id===selected}" ${!fits||state.pending?'disabled':''}>${frameIcon(o.shape)}<strong>${t.name}</strong><small>${t.rarity} · +${count} ô</small><span class="pocket-desc">${t.desc}</span><b>${o.sold?'Đã bán':fits?pocketPrice(o)+' đồng':'Không vừa'}</b></button>`;
 }).join('')+'</div>';
}
function expandBag(preferred){
 const r=current();if(bagOffer(r).disabled)return;
 const {mask,dx,dy}=board(r),stock=pocketStock(r),all=stock.map(o=>o.sold?[]:frameOptions(mask,o.shape));
 let id=Number.isInteger(preferred)&&all[preferred]?.length?preferred:all.findIndex((opts,i)=>opts.length&&pocketPrice(stock[i])<=r.gold);
 if(id<0)id=all.findIndex(opts=>opts.length);
 if(id<0){toast('Không có túi nào còn vừa.');return;}
 let orientation=0,index=0;
 const busy=occupied(r.items.map(it=>({...it,x:it.x+dx,y:it.y+dy})));
 showModal('Ghép túi',`<section class="pocket-editor">
 <div class="pocket-info"><div class="pocket-balance"><b>${capacity(r)}/54 ô đã mở</b><span>${r.gold} đồng</span></div>
 ${frameRack(r,id)}
 <p id="pocket-help"></p><p>Chạm dấu + để đặt. Món đồ phải nằm trọn trong một túi để nhận hiệu ứng.</p></div><div class="pocket-placement">
 <div class="pocket-board" id="frame-board"></div>
 <div class="pocket-controls"><button id="frame-prev" aria-label="Vị trí trước">‹</button><span id="frame-count"></span><button id="frame-next" aria-label="Vị trí sau">›</button><button id="frame-turn">↻ Xoay</button></div>
 <div class="pocket-confirm"><button id="frame-cancel" class="activity-btn secondary">Hủy</button><button id="frame-buy" class="activity-btn"></button></div></div>
 </section>`);
 const root=$('modal-body');
 function draw(){
  const {places,rot}=all[id][orientation],at=places[index],f={price:pocketPrice(stock[id])},t=POCKETS[stock[id].kind];
  $('pocket-help').textContent=t.name+' · '+t.desc;
  $('frame-board').style.setProperty('--pocket',t.color);
  root.querySelectorAll('[data-frame]').forEach(b=>b.setAttribute('aria-pressed',Number(b.dataset.frame)===id));
  $('frame-board').innerHTML=[...mask].map((cell,i)=>{
   const opened=cell!=='0',active=at.includes(i),possible=places.some(p=>p.includes(i));
   const type=opened?'opened':active?'chosen':possible?'possible':'';
   return `<button type="button" class="${type}" style="${pocketAt(r,i)?pocketStyle(pocketAt(r,i),i):''}" data-pos="${i}" aria-label="Hàng ${1+Math.floor(i/9)}, cột ${i%9+1}" ${possible?'':'disabled'}>${opened?(busy.has(i%9+','+Math.floor(i/9))?'●':''):possible?'+':''}</button>`;
  }).join('');
  $('frame-count').textContent='Vị trí '+(index+1)+' / '+places.length;
  $('frame-turn').disabled=all[id].length<2;
  $('frame-prev').disabled=$('frame-next').disabled=places.length===1;
  $('frame-buy').disabled=r.gold<f.price;
  $('frame-buy').textContent=r.gold<f.price?'Thiếu '+(f.price-r.gold)+' đồng':'Gắn +'+at.length+' ô · '+f.price+' đồng';
  $('frame-buy').onclick=()=>{if(buyPocket(r,id,rot,at))hideModal();};
  $('frame-board').onclick=e=>{
   const b=e.target.closest('[data-pos]');if(!b||b.disabled)return;
   const cell=Number(b.dataset.pos);
   for(let j=1;j<=places.length;j++){const k=(index+j)%places.length;if(places[k].includes(cell)){index=k;break;}}
   draw();
  };
 }
 root.querySelectorAll('[data-frame]').forEach(b=>b.onclick=()=>{id=Number(b.dataset.frame);orientation=index=0;draw();});
 $('frame-cancel').onclick=hideModal;
 $('frame-turn').onclick=()=>{orientation=(orientation+1)%all[id].length;index=0;draw();};
 for(const [key,step] of [['frame-prev',-1],['frame-next',1]])$(key).onclick=()=>{const n=all[id][orientation].places.length;index=(index+n+step)%n;draw();};
 draw();
}
let nextDifficulty='normal',nextStartFloor=1,nextAscension=0;
const unlockTasks={
 fire:'Gặp An Dương Vương hoặc vượt Hồ Tây (Hồi I)',
 alchemy:'Gặp Mỵ Châu hoặc nghỉ hồi máu tại suối',
 guard:'Gặp Thạch Sanh hoặc ghép thành công một món đồ',
 ice:'Gặp Yết Kiêu hoặc thắng một trận tinh anh',
 talisman:'Gặp Tiên Dung / Từ Đạo Hạnh hoặc gắn một khung túi'
};
function heroOpen(i){const id=SECTS[i]?.id;return id==='sword'||!!state.meta.unlockedHeroes?.includes(id)||!!state.meta.oldHeroes?.includes(id)}
function unlockHero(id,reason){
 const i=SECTS.findIndex(h=>h.id===id);if(i<0||heroOpen(i))return false;
 (state.meta.unlockedHeroes??=[]).push(id);
 if(current())ledger('Mở khóa '+SECTS[i].name+' · '+reason,'good');
 toast('Đã mở '+SECTS[i].name+' cho chuyến sau!');return true;
}
function migrateHeroes(data){
 const m=data.meta;if(m.heroRules===1)return;
 const old=[0,1,3,6,10,15],wins=m.battlesWon||0;
 m.unlockedHeroes=[...new Set([...(Array.isArray(m.unlockedHeroes)?m.unlockedHeroes:[]),...SECTS.filter((h,i)=>wins>=old[i]||m.oldHeroes?.includes(h.id)||data.run?.sectId===h.id||m.history?.some(x=>x.sect===h.name)).map(h=>h.id)])];
 m.heroRules=1;
}

function chooseSect(force){syncMeta();nextDifficulty=current()?.difficulty||nextDifficulty;if((state.meta.maxFloor||1)<3)nextStartFloor=1;if(current()?.phase==='battle'){toast('Hãy hoàn thành trận đấu trước.');return;}const maxAsc=unlockedAscension();nextAscension=Math.min(nextAscension,maxAsc);const ascHtml=`<div class="ascension-select"><b>⚡ Bậc thử thách · Đã mở: ${maxAsc}/10</b><div class="asc-ctrl"><button type="button" class="asc-step" id="asc-dec" ${nextAscension<=0?'disabled':''}>−</button><span id="asc-val">Cấp ${nextAscension}</span><button type="button" class="asc-step" id="asc-inc" ${nextAscension>=maxAsc?'disabled':''}>+</button><small id="asc-desc">${ASCENSION_DESCS[nextAscension]}</small></div></div>`;const canSkip=(state.meta.maxFloor||1)>=3;const cpHtml=canSkip?`<div class="checkpoint-select"><b>Mốc khởi hành (Kỷ lục: Tầng ${state.meta.maxFloor})</b><div><button class="difficulty-choice ${nextStartFloor===1?'active':''}" data-startfloor="1"><b>Tầng 1 · Thanh Vân</b><small>Leo từ đầu, tích lũy túi đồ</small></button><button class="difficulty-choice ${nextStartFloor===3?'active':''}" data-startfloor="3"><b>Tầng 3 · Nhảy tầng</b><small>Khởi hành thẳng Tầng 3 (+36 đồng, Đội trưởng, có đường tới chợ trước trận đầu)</small></button></div></div>`:'';showModal('Chọn tướng · Mở khóa qua hành trình', '<div class="modal-panes choose-panes"><section data-pane-label="Thiết lập" class="choose-settings"><div class="difficulty-select"><b>Độ khó chuyến đi</b><div>'+Object.entries(DIFFICULTIES).map(([id,d])=>`<button class="difficulty-choice ${nextDifficulty===id?'active':''}" data-difficulty="${id}"><b>${d.label}</b><small>${d.desc}</small></button>`).join('')+'</div></div>'+ascHtml+cpHtml+'</section><section data-pane-label="Tướng"><div class="sect-grid">'+SECTS.map((s,i)=>!heroOpen(i)?`<button class="sect-choice" disabled><img style="filter:grayscale(1);opacity:.55" src="Assets/mc/face/${s.art}.webp" alt=""><span><b>${s.name}</b><small>🔒 ${unlockTasks[s.id]}</small></span></button>`:`<button class="sect-choice" data-sect="${s.id}"><img src="Assets/mc/face/${s.art}.webp" alt=""><span><b>${s.name}</b><small>${s.desc}</small><small>${talents[s.id]}</small><small>${s.items.map(id=>itemDef(id).name).slice(0,3).join(' · ')}</small><small class="mastery-note">${esc(heroRecordLabel(s.id))}</small></span></button>`).join('')+'</div></section></div>');$('modal-body').querySelectorAll('[data-difficulty]').forEach(b=>b.onclick=()=>{nextDifficulty=b.dataset.difficulty;$('modal-body').querySelectorAll('[data-difficulty]').forEach(x=>x.classList.toggle('active',x===b));});$('modal-body').querySelectorAll('[data-startfloor]').forEach(b=>b.onclick=()=>{nextStartFloor=Number(b.dataset.startfloor);$('modal-body').querySelectorAll('[data-startfloor]').forEach(x=>x.classList.toggle('active',x===b));});
 const syncAsc=()=>{if($('asc-val'))$('asc-val').textContent='Cấp '+nextAscension;if($('asc-desc'))$('asc-desc').textContent=ASCENSION_DESCS[nextAscension];if($('asc-dec'))$('asc-dec').disabled=nextAscension<=0;if($('asc-inc'))$('asc-inc').disabled=nextAscension>=maxAsc;};
 if($('asc-dec'))$('asc-dec').onclick=()=>{if(nextAscension>0){nextAscension--;syncAsc();}};
 if($('asc-inc'))$('asc-inc').onclick=()=>{if(nextAscension<maxAsc){nextAscension++;syncAsc();}};$('modal-body').querySelectorAll('[data-sect]').forEach(b=>b.onclick=()=>{if(state.setupPending){state.setupPending=false;state.meta.runs=0;}hideModal();const previous=current();newRun(force,b.dataset.sect,nextStartFloor);if(current()!==previous)startJourneyStory();});}
function initialSectItems(sect,w,h){const items=[];for(const id of sect.items){const it=makeItem(id);let pos=null;for(let rot=0;rot<4&&!pos;rot++){it.rot=rot;for(let y=0;y<h&&!pos;y++)for(let x=0;x<w&&!pos;x++)if(canPlace(it,x,y,items,it.uid,w,h,null)&&!fusionLinks([...items,{...it,x,y}]).length)pos={x,y};}if(pos){Object.assign(it,pos);items.push(it);}}return items;}
const RECIPES=[
 ['ancient_sword','thunder_talisman','mythic_thunder_sword'],
 ['blood_blade','fire_fox','mythic_blood_blade'],
 ['gold_cauldron','venom_gourd','mythic_alchemy_cauldron'],
 ['earth_blade','shield_hammer','mythic_mountain_hammer'],
 ['cold_pendant','cloud_robe','mythic_frost_robe'],
 ['seven_star','haste_bell','mythic_star_array'],
 ['feng_sword','feng_sword','thunder_sword'],
 ['thunder_sword','sword_manual','ancient_sword'],
 ['feng_sword','fire_talisman','blood_blade'],
 ['fire_talisman','blood_ring','fire_fox'],
 ['qi_pill','qi_pill','spring_pill'],
 ['bronze_cauldron','spring_pill','gold_cauldron'],
 ['bronze_cauldron','blood_blade','venom_gourd'],
 ['wood_armor','wood_armor','iron_armor'],
 ['bronze_cauldron','diamond_talisman','mountain_cauldron'],
 ['iron_armor','blood_blade','earth_blade'],
 ['iron_armor','diamond_talisman','shield_hammer'],
 ['cold_pendant','burst_pill','ice_manual'],
 ['gather_jade','gather_jade','five_orb'],
 ['gather_formation','sword_manual','seven_star'],
 ['gather_formation','ancient_sword','haste_bell'],
 ['fire_talisman','fire_talisman','thunder_talisman'],
 ['gather_jade','wood_armor','earth_seal'],
 ['purple_ring','blood_ring','cursed_mirror'],
 ['gather_jade','blue_bird','jade_flute'],
 ['cold_pendant','fire_talisman','soul_lantern'],
 ['jade_flute','turtle_shell','lotus_mirror'],
 ['iron_fan','ancient_sword','dragon_spear'],
 ['ruby_gem','feng_sword','blood_blade'],
 ['ruby_gem','iron_fan','fire_fox'],
 ['amber_gem','feng_sword','thunder_sword'],
 ['amber_gem','gather_jade','thunder_talisman'],
 ['venom_gem','qi_pill','venom_gourd'],
 ['frost_gem','wood_armor','cloud_robe']
];
const CRAFTED_IDS=new Set(RECIPES.map(q=>q[2]));
function recipeInputs(recipe,items=current()?.items||[]){let pair=null;for(const a of items.filter(it=>it.id===recipe[0]))for(const b of items.filter(it=>it.id===recipe[1]&&it.uid!==a.uid)){if(adjacent(a,b))return [a,b];pair??=[a,b];}return pair;}
function fusionLinks(items=current()?.items||[],includeLocked=false){
 const used=new Set(),links=[];
 for(let ri=0;ri<RECIPES.length;ri++){
  const q=RECIPES[ri];
  for(const a of items){
   if(a.id!==q[0]||used.has(a.uid)||(!includeLocked&&a.lockFuse))continue;
   const b=items.find(x=>x.uid!==a.uid&&x.id===q[1]&&!used.has(x.uid)&&(!includeLocked?!x.lockFuse:true)&&adjacent(a,x));
   if(b){used.add(a.uid);used.add(b.uid);links.push({recipeIndex:ri,recipe:q,a,b,outId:q[2],locked:!!(a.lockFuse||b.lockFuse),aPos:`${a.x+1},${a.y+1}`,bPos:`${b.x+1},${b.y+1}`});}
  }
 }
 return links;
}
function toggleLockFuse(){const r=current();if(!r||['battle','defeat','victory'].includes(r.phase)||!state.selected)return;const it=r.items.find(x=>x.uid===state.selected);if(!it)return;it.lockFuse=!it.lockFuse;save();render();toast(it.lockFuse?'Đã khóa ghép '+itemDef(it.id).name+' (sẽ không tự ghép đồ).':'Đã mở khóa ghép '+itemDef(it.id).name+'.');}
function craftHintsFor(id,items=current()?.items||[]){
 const out=[];
 for(const q of RECIPES){
  const partner=q[0]===id?q[1]:q[1]===id?q[0]:null;
  if(partner&&items.some(it=>it.id===partner))out.push({recipeIndex:RECIPES.indexOf(q),partnerId:partner,outId:q[2]});
 }
 return out;
}
function autoFuseAfterBattle(r){
 const crafted=[];const skipped=new Set();
 for(let guard=0;guard<12;guard++){
  const links=fusionLinks(r.items).filter(l=>!skipped.has(l.a.uid+':'+l.b.uid));
  if(!links.length)break;
  const l=links[0];
  const left=r.items.filter(it=>it.uid!==l.a.uid&&it.uid!==l.b.uid);
  const it=makeItem(l.outId);
  let pos=null;
  const anchorPts=[[l.a.x,l.a.y],[l.b.x,l.b.y]];
  for(const [ax,ay] of anchorPts){for(let rot=0;rot<4&&!pos;rot++){it.rot=rot;if(canPlace(it,ax,ay,left,it.uid,r.bagW||7,r.bagH||6))pos={x:ax,y:ay,rot};}}
  if(!pos){for(let rot=0;rot<4&&!pos;rot++){it.rot=rot;const p=firstFit(it,left);if(p)pos={x:p.x,y:p.y,rot};}}
  if(!pos){skipped.add(l.a.uid+':'+l.b.uid);continue;}
  Object.assign(it,pos);
  r.items=[...left,it];
  state.meta.forgeCount=(state.meta.forgeCount||0)+1;
  if(itemDef(l.outId).rarity==='mythic')state.meta.mythicCrafted=(state.meta.mythicCrafted||0)+1;
  const book=state.meta.knownRecipes??=[];
  if(!book.includes(l.recipeIndex)){book.push(l.recipeIndex);ledger('Đã ghi công thức '+itemDef(l.a.id).name+' + '+itemDef(l.b.id).name+' → '+resultName(l.recipeIndex),'good');}
  const cash=2*metaLv('scrap'),heal=5*metaLv('salve');
  if(cash){r.gold+=cash;r.report.loot+=cash;ledger('Tận dụng +'+cash+' đồng','good');}
  if(heal)r.hp=Math.min(stats().hpMax,r.hp+heal);
  crafted.push(resultName(l.recipeIndex));
 }
 if(crafted.length){unlockHero('guard','Ghép đồ thành công');
  r.hp=Math.min(r.hp,stats().hpMax);
  r.lastFused=crafted;
  ledger('Tự động ghép đồ sau trận: '+crafted.join(', ')+'!','good');
  checkAchievements();
  playCue('forge');
  toast('Ghép đồ thành công: '+crafted.join(', ')+'!');
 }
 return crafted;
}
function known(i){return !!state.meta.knownRecipes?.includes(i)}
function resultName(i){return known(i)?itemDef(RECIPES[i][2]).name:'?'}
function forgeMenu(){
 const r=current();if(!r)return;
 const activeLinks=fusionLinks(r.items),readySet=new Set(activeLinks.map(l=>l.recipeIndex));
 const rows=RECIPES.map((q,i)=>{
  const inp=recipeInputs(q,r.items),ready=readySet.has(i),owned=!!inp,hasOne=!owned&&(r.items.some(x=>x.id===q[0])||r.items.some(x=>x.id===q[1]));
  const out=itemDef(q[2]),rank=ready?0:owned?1:hasOne?2:3;
  const status=owned&&!ready&&(inp.some(x=>x.lockFuse))?'Mở khóa ghép ở cả hai món':ready?'Chờ ghép đồ sau trận':owned?'Đặt cạnh nhau để ghép':hasOne?'Còn thiếu 1 món':'Chưa có nguyên liệu';
  if(!known(i))return {rank,html:owned||hasOne?`<div class="recipe-row"><b>?</b><span>${itemDef(q[0]).name} + ${itemDef(q[1]).name}<small>Chưa khám phá</small></span><em>${status}</em></div>`:''};
  return {rank,html:`<div class="recipe-row ${ready?'recipe-ready':owned?'recipe-owned':''} ${out.rarity==='mythic'?'recipe-mythic':''}">${imageOrFallback(q[2])}<span><b>${esc(out.name)}${out.rarity==='mythic'?'<span class="mythic-tag">BÁU VẬT</span>':''}</b><small>${esc(itemDef(q[0]).name)} + ${esc(itemDef(q[1]).name)}</small><small class="item-facts">${esc(itemFacts(q[2]))}</small></span><em>${status}</em></div>`};
 }).sort((a,b)=>a.rank-b.rank);
 showModal('Sổ Công Thức Ghép Đồ ('+(state.meta.knownRecipes?.length||0)+'/'+RECIPES.length+')','<p>Sổ chỉ ghi từng công thức sau khi ghép thành công. Dấu ? là gợi ý từ đồ đang mang. Đặt <strong>2 nguyên liệu sát cạnh nhau</strong> trong túi hành trang. Khi <strong>thắng 1 trận</strong>, chúng sẽ <strong>tự động ghép đồ miễn phí</strong> thành trang bị cấp cao hoặc Báu vật!</p><div class="recipe-list">'+rows.map(x=>x.html).join('')+'</div>',[{label:'Đóng'}]);
}
function renderProgress(){const r=current(),next=RANKS[r.rank+1],locked=state.pending||['battle','defeat','victory'].includes(r.phase);$('bag-size').textContent=r.bagMask?capacity(r)+'/54 ô':bagW()+' × '+bagH();$('cult-rank').textContent=RANKS[r.rank].name;$('cult-xp').textContent=next?`${r.exp} / ${next.need} kinh nghiệm`:`${r.exp} kinh nghiệm · đạt bậc cao nhất`;$('cult-fill').style.width=(next?Math.min(100,r.exp/next.need*100):100)+'%';$('breakthrough-btn').textContent=next?`Lên bậc · ${next.cost} đồng`:'Bậc cao nhất';$('breakthrough-btn').disabled=!!locked||!next||r.exp<next.need||r.gold<next.cost;const offer=bagOffer();$('expand-btn').textContent=offer.label;$('expand-btn').disabled=offer.disabled;
$('forge-btn').disabled=!!locked;$('sect-passive').textContent=sectFor(r.sectId).desc+' · '+talents[r.sectId];const portrait=document.querySelector('.cultivator-portrait img');const src='Assets/mc/face/'+sectFor(r.sectId).art+'.webp';if(portrait.getAttribute('src')!==src)portrait.src=src;}

function buildStats(items,atkBonus=0,hpBonus=0,sectId,rank=0,limitBreak=0){
 const r={items},s={atk:12+atkBonus,def:2,hpMax:100+hpBonus,hp:100+hpBonus,qi:0,crit:.05,heal:0,burst:0};
 r.items.forEach(it=>{const d=itemDef(it.id),st=items===current()?.items?pocketStats(current(),it):d.stats||{};Object.entries(st).forEach(([k,v])=>{if(k==='hp')s.hpMax+=v;else if(k==='heal'){if(d.cat==='cauldron')s.heal+=v;}else if(k==='burst')s.burst+=v;else if(k==='atk'||k==='def'||k==='qi'||k==='crit')s[k]+=v;});});
 s.atk+=rank*3;s.hpMax+=rank*12;s.def+=rank;
 if(sectId==='sword')s.atk+=2;
 if(sectId==='guard'){s.def+=2;s.hpMax+=12;}
 if(sectId==='ice')s.def+=2;
 if(sectId==='alchemy')s.hpMax+=20;
 if(sectId==='talisman'){s.qi+=5;s.hpMax+=10;}
 s.atk=Math.max(1,s.atk);s.hpMax=Math.max(20,s.hpMax);s.def=s.def<=10?s.def:10+Math.floor((s.def-10)*.25);s.crit=Math.min(.45,s.crit);
 s.burstRaw=Math.max(0,s.burst||0);s.healRaw=Math.max(0,s.heal||0);
 s.burst=Math.min(35+limitBreak*10,s.burstRaw);s.heal=Math.min(18+limitBreak*6,s.healRaw);
 return {...s,synergies:[],synergyDetails:[]};
}
function randomItem(exclude=[],sectId=null){const activeSect=sectId?sectFor(sectId).id:current()?.sectId||null;const pool=ITEMS.filter(x=>x.rarity!=='mythic'&&x.cat!=='curse'&&!exclude.includes(x.id)&&(!x.sectOnly||x.sectOnly===activeSect));const weights=pool.map(x=>(x.sectOnly?3.2:(x.rarity==='epic'?1:x.rarity==='rare'?3:6)));let n=Math.random()*weights.reduce((a,b)=>a+b,0);for(let i=0;i<pool.length;i++){n-=weights[i];if(n<=0)return pool[i].id;}return pool[0].id;}
const BOSS_ASPECTS={
 fire:{label:"Huyết hỏa",desc:"Cuồng hóa (≤50% HP): +25 thuẫn, chiêu cuồng kích gây độc & sát thương cao.",counter:"Ưu tiên kết liễu nhanh hoặc giữ thuốc hồi máu.",shield:25},
 guard:{label:"Hộ thể phản chấn",desc:"Cuồng hóa (≤50% HP): +38 thuẫn, phản 3 sát thương mỗi đòn đánh khi còn thuẫn.",counter:"Dùng trang bị xuyên thủ hoặc sát thương độc bỏ qua giáp.",shield:38},
 lightning:{label:"Lôi nha",desc:"Cuồng hóa (≤50% HP): +16 thuẫn, thiên lôi xuyên 22% thủ và ngắt chiêu 1s.",counter:"Giữ khiên ổn định và trang bị hồi chiêu ngắn.",shield:16},
 shatter:{label:"Phá giáp",desc:"Cuồng hóa (≤50% HP): +20 thuẫn, chiêu cường hóa phá tan 60% khiên của ngươi.",counter:"Tránh chỉ chồng thuẫn — ưu tiên hồi máu & chí mạng.",shield:20},
 drain:{label:"Thôn linh",desc:"Cuồng hóa (≤50% HP): +22 thuẫn, chiêu cường hóa hút 2 thể lực và hồi 4% HP.",counter:"Mang trang bị Hồi sức hoặc chiêu 0 thể lực để tránh nghẽn.",shield:22}
};
const BOSS_PHASE_TWO={
 ho_tinh:{title:'Màn mê hoặc',detail:'Khi nổi giận, mỗi đòn mê hoặc nhắm món gây sát thương mạnh nhất còn dùng được, khóa 2 giây.',counter:'Chia sát thương giữa hai món và giữ thuốc giải mê.'},
 chan_tinh:{title:'Sóng dữ',detail:'Khi nổi giận, phá khiên mỗi 3 đòn thay vì 4; phá 45% khiên và đánh mạnh, sau đó hở sườn 2 giây.',counter:'Dùng thêm hồi máu, không dựa hết vào một lớp khiên lớn.'},
 moc_tinh:{title:'Rễ cây trỗi dậy',detail:'Khi nổi giận, hồi 5,5% máu mỗi 3 nhịp; lửa chặn 85% lượng hồi, độc chặn 40% nếu không cháy.',counter:'Duy trì thiêu đốt để vượt qua hồi phục.'},
 thuong_luong:{title:'Nước dâng',detail:'Khi nổi giận, sóng đổi từ hàng đáy lên hàng đầu mỗi 3 đòn; hàng chịu sóng chậm 45%.',counter:'Hàng giữa không chịu sóng; các hàng biên đổi luân phiên.'}
};
function surgeRow(c,h){return c.bossPhase===2&&Math.floor((c.enemyActions||0)/3)%2===1?0:h-1;}
function tidalBreak(c){return c.bossPhase===2?.45:.60;}
function tidalInterval(c){return c.bossPhase===2?3:4;}
function bossPhaseDetail(e){return BOSS_PHASE_TWO[e?.tactic]||null;}
const TACTIC_TRAITS={
 chan_tinh:{title:'Phá Khiên',detail:'Sau mỗi 4 đòn đánh, đối thủ phá 60% khiên chắn và giáng đòn mạnh, sau đó hở sườn 2 giây (+20% sát thương đòn đánh).',counter:'Không dựa hoàn toàn vào khiên; ưu tiên hồi máu, độc hoặc dồn sát thương sớm.'},
 ho_tinh:{title:'Hồ Tinh · Mê Hoặc',detail:'Mỗi 3 đòn đánh, vô hiệu hóa trang bị sắp kích hoạt nhất trong túi suốt 2 giây.',counter:'Phân bổ sức mạnh ra nhiều trang bị thay vì chỉ phụ thuộc 1 món chủ lực.'},
 moc_tinh:{title:'Mộc Tinh · Tái Sinh & Sợ Lửa',detail:'Mỗi 3 nhịp hồi 4,5% máu tối đa (giảm 75% khi bị cháy) và nhận +50% sát thương từ hệ Hỏa; độc giảm hồi 40% khi không cháy.',counter:'Mang trang bị hệ Hỏa (Bùa Lửa, Hồ Ly Lửa, Vạc Lửa) để thiêu đốt và chặn hồi máu.'},
 thuong_luong:{title:'Thuồng Luồng · Sóng Ngầm Hàng Đáy',detail:'Làm chậm +30% thời gian hồi chiêu của mọi trang bị chạm hàng dưới cùng của túi.',counter:'Kéo các trang bị chủ lực lên các hàng trên cùng trước khi khai chiến!'},
 quy_doi:{title:'Quỷ Đói · Cướp Hồi Máu',detail:'Ăn cắp 50% mọi hiệu ứng hồi máu của bạn trong trận để hồi cho chính nó.',counter:'Thay bớt đồ hồi máu bằng Khiên chắn hoặc dồn sát thương kết liễu nhanh.'},
 than_giu_cua:{title:'Thần Giữ Cửa · Kính Chiếu Yêu',detail:'Đầu trận sao chép trang bị chủ động mạnh nhất của bạn và dùng chính chiêu đó phản kích mỗi 3 nhịp.',counter:'Chuẩn bị khiên hoặc ngắt chiêu để chống lại chính đòn mạnh nhất của bản thân.'}
};
function enemyTraitSummary(e){if(e?.tactic&&TACTIC_TRAITS[e.tactic])return TACTIC_TRAITS[e.tactic];
 if(!e||e.items)return null;
 if(e.boss){const a=bossAspect({aspect:e.aspect});return {title:'Chiêu của trùm · '+a.label,detail:a.desc,counter:a.counter};}
 if(e.human){
  const m={
   sword:{title:'Tay gươm · Liên Trảm',detail:'Mỗi 3 nhịp tung Kiếm khí trảm phong (×1.35 ST, xuyên 18% thủ).',counter:'Dựng khiên hoặc ngắt chiêu đúng nhịp.'},
   fire:{title:'Phóng lửa · Thiêu Đốt',detail:'Mỗi 3 nhịp tung Hỏa phù bạo liệt (×1.18 ST + thiêu đốt 2s).',counter:'Giữ thuốc hồi phục để trụ sát thương theo thời gian.'},
   ice:{title:'Băng giá · Khống Chế',detail:'Mỗi 3 nhịp tung Hàn băng chỉ (xuyên 12% thủ + ngắt chiêu 1s).',counter:'Dùng trang bị hồi chiêu ngắn để ít bị gián đoạn.'},
   guard:{title:'Võ sĩ · Hộ Giáp',detail:'Mỗi 3 nhịp dựng +8 khiên kèm Huyền giáp chấn kích.',counter:'Ưu tiên trang bị xuyên thủ hoặc gây độc.'},
   talisman:{title:'Thầy bùa · Nhiễu Linh',detail:'Mỗi 3 nhịp tung Lôi phù xuyên tâm (xuyên 35% thủ, hút 1 thể lực).',counter:'Kèm đồ Hồi sức để không bị hụt khí.'}
  }[e.style]||{title:'Thổ phỉ · Tà Pháp',detail:'Mỗi 3 nhịp tung đòn xuyên thủ và hút thể lực.',counter:'Cân bằng hồi phục và giữ sức.'};
  return m;
 }
 const b={
  snake:{title:'Yêu Xà · Kịch Độc',detail:'Mỗi 2 nhịp tung Thanh lân độc nha gây 3 tầng độc bỏ qua thủ.',counter:'Ưu tiên hồi máu hoặc dồn sát thương kết thúc sớm.'},
  bug:{title:'Giáp Thú · Thiết Bì',detail:'Mỗi 3 nhịp dựng +10 khiên và tung đòn trọng kích.',counter:'Dùng đòn xuyên thủ hoặc độc để xuyên qua lớp giáp.'},
  golem:{title:'Cự Thú · Hộ Thể',detail:'Mỗi 3 nhịp dựng +10 khiên và tung đòn trọng kích.',counter:'Dùng đòn xuyên thủ hoặc độc để xuyên qua lớp giáp.'},
  cultist:{title:'Kẻ cướp · Hút Linh',detail:'Mỗi 3 nhịp tung Tà pháp xuyên 65% thủ và hút 2 thể lực.',counter:'Mang trang bị Hồi sức hoặc chiêu 0 thể lực.'},
  wolf:{title:'Mãnh Thú · Cuồng Kích',detail:'Mỗi 3 nhịp tung Lang nha liên kích (×1.45 sát thương).',counter:'Dựng khiên để hấp thụ đòn bùng nổ.'}
 }[e.art];
 return b||null;
}
function enemyNextIntent(e,c,region=1){
 if(!e||e.items||!c)return null;
 const eta=Math.max(0,(c.nextEnemy||2)-(c.t||0));
 if((c.enemyStun||0)>0)return {icon:'❄',label:'Đang bị ngắt chiêu',desc:'Mất lượt tấn công trong nhịp này',danger:'stunned',eta};
 const n=(c.enemyActions||0)+1;
 if(e.tactic==='chan_tinh'&&n%tidalInterval(c)===0)return {icon:'💥',label:e.name+' · Phá khiên',desc:`Phá ${Math.round(tidalBreak(c)*100)}% khiên · ~${Math.round(e.atk*1.25)} ST · hở 2 giây`,danger:'boss',eta};
 if(e.tactic==='ho_tinh'&&n%3===0)return {icon:'🦊',label:'Hồ Tinh Mê Hoặc',desc:`Khóa ${c.bossPhase===2?'món đánh mạnh nhất':'1 món sắp kích hoạt'} trong 2s · ~${e.atk} ST`,danger:'special',eta};
 if(e.tactic==='than_giu_cua'&&n%3===0&&c.copiedSkill)return {icon:'🪞',label:'Sao chép · '+c.copiedSkill.name,desc:`Tung lại chiêu mạnh nhất của ngươi (~${Math.round(c.copiedSkill.dmg)} ST)`,danger:'boss',eta};
 if(e.tactic==='thuong_luong'&&c.bossPhase===2&&n%3===0)return {icon:'🌊',label:'Đổi dòng nước',desc:'Sóng chuyển sang hàng '+(Math.floor(n/3)%2?'đầu':'đáy')+' · chậm hồi chiêu 45% · kèm đòn đánh',danger:'special',eta};
 const sealNote=(e.boss&&region>=3&&n%4===0)?' · +Phong ấn 1 trang bị (+2s hồi)':'';
 if(e.boss&&c.bossPhase===2&&n%2===0){
  if(e.aspect==='guard')return {icon:'🛡',label:'Hộ thể chấn kích',desc:`~${Math.round(e.atk*.95)} ST · +5 thuẫn · Phản chấn 3 ST`+sealNote,danger:'boss',eta};
  if(e.aspect==='lightning')return {icon:'⚡',label:'Lôi nha xuyên thủ',desc:`~${e.atk} ST · Xuyên 22% thủ · Ngắt chiêu 1s`+sealNote,danger:'boss',eta};
  if(e.aspect==='shatter')return {icon:'💥',label:'Phá giáp trọng trảm',desc:`Phá 60% khiên · ~${Math.round(e.atk*1.15)} ST`+sealNote,danger:'boss',eta};
  if(e.aspect==='drain')return {icon:'🌀',label:'Thôn linh hấp huyết',desc:`Hút 2 thể lực · Hồi 4% HP · ~${Math.round(e.atk*.95)} ST`+sealNote,danger:'boss',eta};
  return {icon:'🔥',label:'Huyết hỏa cuồng kích',desc:`~${Math.round(e.atk*1.1)} ST · Gieo 2 tầng độc`+sealNote,danger:'boss',eta};
 }
 if(e.boss&&region>=3&&n%4===0)return {icon:'⛓',label:'Phong Ấn + Phản kích',desc:`~${e.atk} ST · Làm chậm 1 trang bị thêm 2s`,danger:'boss',eta};
 if(e.human&&n%3===0){
  if(e.style==='sword')return {icon:'⚔',label:'Kiếm khí trảm phong',desc:`~${Math.round(e.atk*1.35)} ST · Xuyên 18% thủ`,danger:'heavy',eta};
  if(e.style==='fire')return {icon:'🔥',label:'Hỏa phù bạo liệt',desc:`~${Math.round(e.atk*1.18)} ST · Thiêu đốt 2s`,danger:'special',eta};
  if(e.style==='ice')return {icon:'❄',label:'Hàn băng chỉ',desc:`~${Math.round(e.atk*1.08)} ST · Ngắt chiêu 1s`,danger:'special',eta};
  if(e.style==='guard')return {icon:'🛡',label:'Huyền giáp chấn kích',desc:`+8 khiên · ~${Math.round(e.atk*1.08)} ST`,danger:'heavy',eta};
  return {icon:'⚡',label:'Lôi phù xuyên tâm',desc:`~${Math.round(e.atk*1.22)} ST · Xuyên 35% thủ · Hút 1 khí`,danger:'special',eta};
 }
 if(e.art==='snake'&&n%2===0)return {icon:'☠',label:'Thanh lân độc nha',desc:`~${e.atk} ST · Gieo 3 tầng độc`,danger:'special',eta};
 if((e.art==='bug'||e.art==='golem')&&n%3===0)return {icon:'🛡',label:'Huyền giáp trọng kích',desc:`+10 khiên · ~${Math.round(e.atk*1.1)} ST`,danger:'heavy',eta};
 if(e.art==='cultist'&&n%3===0)return {icon:'⚡',label:'Tà pháp xuyên tâm',desc:`~${Math.round(e.atk*1.25)} ST · Xuyên 65% thủ · Hút 2 khí`,danger:'special',eta};
 if(e.art==='wolf'&&n%3===0)return {icon:'🐺',label:'Lang nha liên kích',desc:`Đòn nặng ~${Math.round(e.atk*1.45)} ST`,danger:'heavy',eta};
 return {icon:'⚔',label:e.name+' phản kích',desc:`Đòn thường ~${e.atk} ST`,danger:'normal',eta};
}
function enemyTraitBox(e){
 const t=enemyTraitSummary(e);if(!t)return '';
 const traits=[t];if(e.boss&&e.tactic){const a=bossAspect(e);traits.push({title:'Cuồng hóa · '+a.label,detail:a.desc,counter:a.counter});const unique=bossPhaseDetail(e);if(unique)traits.push(unique);}
 return traits.map((v,i)=>`<div class="enemy-trait-box"><b>✦ ${esc(v.title)}</b><p>${esc(v.detail)} ${i===0?hazard(e):''}</p></div>`).join('');
}
function enemyIntentBanner(r){
 const intent=enemyNextIntent(r.enemy,r.combat,r.region);if(!intent)return '';
 const when=intent.danger==='stunned'?'Nhịp này':intent.eta<=1?'Sắp tung (1s)':'Sau '+intent.eta+'s';
 return `<div class="enemy-intent-bar intent-${intent.danger}"><span class="intent-icon">${intent.icon}</span><div class="intent-copy">${r.enemy?.boss?`<small class="boss-phase-tag">Giai đoạn ${r.combat?.bossPhase||1}/2 · ${r.combat?.bossPhase===2?(bossPhaseDetail(r.enemy)?.title||'Nổi giận'):'Thăm dò'}</small>`:''}<b>Địch sắp ra đòn · ${esc(intent.label)}</b><small>${esc(intent.desc)}</small></div><span class="intent-eta">${when}</span></div>`;
}
function bossAspect(node){return BOSS_ASPECTS[node?.aspect]||BOSS_ASPECTS.fire;}
// A missing route key means the original 3.4 graph.
const TRAILS=[
 {name:'Đường thiên lý',middle:[[3,6],[4,6],[4,7],[5,7]],late:[[6,8],[6,9],[7,9]],shop:4,rest:9},
 {name:'Lối ven sông',middle:[[3,6],[4,6],[5,6],[5,7]],late:[[6,8],[7,8],[7,9]],shop:6,rest:8},
 {name:'Đường qua đèo',middle:[[3,6],[3,7],[4,7],[5,7]],late:[[6,8],[6,9],[7,9]],shop:7,rest:9},
 {name:'Ngả rừng sâu',middle:[[3,6],[4,6],[4,7],[5,7]],late:[[6,8],[7,8],[7,9]],shop:6,rest:8},
 {name:'Lối bến đò',middle:[[3,6],[4,6],[4,7],[5,6],[5,7]],late:[[6,8],[6,9],[7,9]],shop:7,rest:9}
].map(t=>({...t,edges:[[0,1],[0,2],[1,3],[1,4],[2,4],[2,5],...t.middle,...t.late,[8,10],[9,10]]}));
function trail(r=current()){const k=r?.nodes?.[0]?.trail;return Number.isInteger(k)?TRAILS[k]:null;}
const LONG_MAP_POS={0:[500,910],1:[275,790],2:[740,790],3:[165,660],4:[500,660],5:[835,660],6:[300,530],7:[720,530],8:[220,400],9:[775,400],11:[290,275],12:[715,275],13:[235,150],14:[770,150],10:[500,65]};
function longRoute(r){return r?.nodes?.length===15&&r.nodes[0]?.longTrail===true;}
function routeLength(r=current()){return longRoute(r)?7:5;}
function mapPos(id,r=current()){return (longRoute(r)?LONG_MAP_POS:MAP_POS)[id];}
function mapShapeOK(r){return Array.isArray(r?.nodes)&&((r.nodes.length===11&&!r.nodes[0]?.longTrail)||longRoute(r))&&r.nodes.every((n,i)=>n.id===i&&['start','battle','elite','boss','treasure','merchant','event','rest'].includes(n.type))&&r.nodes[0].type==='start'&&r.nodes[10].type==='boss'&&(!longRoute(r)||!!trail(r));}
function edges(r=current()){
 const base=trail(r)?.edges||MAP_EDGES;
 return longRoute(r)?[...base.filter(([a,b])=>b!==10),[8,11],[8,12],[9,11],[9,12],[11,13],[11,14],[12,13],[12,14],[13,10],[14,10]]:base;
}
function routeOK(r){
 const k=r.nodes[0]?.trail;
 if(k===undefined)return true;
 if(!trail(r)||!Array.isArray(r.visited)||r.visited[0]!==0||r.visited.at(-1)!==r.currentNode)return false;
 return r.visited.slice(1).every((v,i)=>edges(r).some(([a,b])=>a===r.visited[i]&&b===v));
}
const LANDS=[
 ['Hồ Tây','Bến Trúc','Rừng Lim','Miếu Cổ','Dốc Đa','Đường Đê','Bãi Dâu','Gò Sen','Bến Sậy','Đảo Cò','Đầm Mù','Hang Hồ Tinh'],
 ['Biển Đông','Cửa Lạch','Bãi Nồm','Miếu Cá Ông','Ghềnh Đá','Làng Chài','Cồn Cát','Hòn Én','Rạn Ngầm','Mũi Sóng','Vực Xanh','Hang Ngư Tinh'],
 ['Phong Châu','Bến Hạc','Rừng Cọ','Đền Hạ','Đồi Chè','Làng Gốm','Bãi Bồi','Dốc Trám','Đền Trung','Rừng Thiêng','Đỉnh Nghĩa Lĩnh','Gốc Xương Cuồng'],
 ['Đầm Giao Long','Bến Lau','Rừng Tre','Miếu Nước','Thác Bạc','Xóm Chài','Cồn Lau','Khe Đá','Bến Trăng','Ghềnh Bọt','Đáy Đầm','Vực Thuồng Luồng']
];
function landFor(nodes){return LANDS[(nodes[10]?.innerBoss??-1)+1]||LANDS[0];}
const LAND_STORIES=[
 {art:'ho-tay',desc:'Bến nước, lũy tre và những rặng sen. Người làng đang cầu mong Hồ Tinh thôi quấy nhiễu.'},
 {art:'bien-dong',desc:'Làng chài nép dưới ghềnh đá. Sóng dữ ngoài khơi báo hiệu Ngư Tinh còn ẩn mình.'},
 {art:'phong-chau',desc:'Rừng cọ, đồi đất đỏ và mái đền bên sườn núi. Mộc Tinh đe dọa vùng đất tổ.'},
 {art:'dam-giao-long',desc:'Bến lau, hàng dừa nước và đầm lầy mênh mông. Thuồng Luồng nổi sóng dưới vực sâu.'}
];
function landStory(r=current()){return LAND_STORIES[(r?.nodes?.[10]?.innerBoss??-1)+1]||LAND_STORIES[0];}
function landScene(r=current()){return 'Assets/backgrounds/land-'+landStory(r).art+'.webp';}
function locationScene(r,e){return e?.ghost?'Assets/backgrounds/arena2.webp':landScene(r);}

function aheadOf(id,r=current()){
 const reachable=new Set([id]);
 for(const [a,b] of edges(r))if(reachable.has(a))reachable.add(b);
 return reachable;
}
function pathHint(id,r=current()){
 const rest=[...aheadOf(id,r)].filter(i=>i!==id).map(i=>r.nodes[i]);
 const hint=type=>rest.some(n=>n.type===type);
 if(id===10)return 'Chặng cuối';
 return 'Sau điểm này · '+(hint('merchant')?'Còn chợ':'Hết chợ')+' · '+(hint('rest')?'Còn suối':'Hết suối');
}
function makeMap(region=1,previous=null,checkpoint=false){
 const pick=xs=>xs[Math.floor(Math.random()*xs.length)];
 const key=pick(TRAILS.map((_,i)=>i).filter(i=>i!==previous?.[0]?.trail));
 const plan=TRAILS[key];
 const types=['start',pick(['battle','event','treasure']),pick(['battle','event','treasure']),
  pick(['battle','event','rest']),pick(['battle','treasure','event']),pick(['battle','event','rest']),
  pick(['battle','elite','treasure']),pick(['battle','elite','event']),pick(['elite','battle','treasure']),pick(['elite','battle','treasure']),'boss'];
 const openingBattle=pick([1,2]);types[openingBattle]='battle';types[openingBattle===1?2:1]='event';
 types[plan.shop]='merchant';types[plan.rest]='rest';
 if(!types.slice(6,10).some(t=>t==='elite'))types[plan.rest===8?9:8]='elite';
 if(checkpoint){
  types[1]='battle';types[2]='event';
  if(plan.shop!==4)types[4]='treasure';
 }
 // One additional opportunity and one optional risk/rest before the boss.
 types.push('event','treasure','elite','rest');
 if(Math.random()<.5)[types[11],types[12]]=[types[12],types[11]];
 if(Math.random()<.5)[types[13],types[14]]=[types[14],types[13]];
 const nodes=types.map((type,id)=>({id,type,depth:id===10?7:id>=13?6:id>=11?5:[0,1,1,2,2,2,3,3,4,4][id],visited:id===0,completed:id===0}));
 nodes[0].trail=key;nodes[0].longTrail=true;
 const boss=nodes[10];
 if(region>=2&&region<=4)boss.innerBoss=region-2;
 else if(region>=5)boss.innerBoss=pick(INNER_BOSSES.map((_,i)=>i).filter(i=>i!==previous?.[10]?.innerBoss));
 boss.aspect=pick(['fire','guard','lightning','shatter','drain'].filter(a=>a!==previous?.[10]?.aspect));
 const land=landFor(nodes),extra=[['Đình Sen','Bến Trăng','Cầu Gỗ','Vườn Bưởi'],['Bến Cá','Miếu Sóng','Bãi Vỏ Ốc','Mũi Đá'],['Đồi Cọ','Bến Hạc','Làng Tre','Đền Thượng'],['Bãi Dừa','Xóm Lau','Bến Gạo','Cầu Đầm']][(boss.innerBoss??-1)+1]||['Bến Trăng','Miếu Đá','Đồi Cỏ','Suối Rừng'];
 for(const n of nodes){
  n.label=n.type==='merchant'?'Chợ '+land[0]:n.type==='rest'?(n.id>=13?'Trạm nghỉ cuối đường':'Suối Ngọc'):n.id>=11?extra[n.id-11]:land[n.id+1];
  if(n.type==='battle')n.enemyIndex=pick(BEAST_ENEMIES.map((_,i)=>i).filter(i=>region<2||i>=BEAST_ENEMIES.length-EXTRA_BEASTS.length));
  if(n.type==='elite')n.enemyIndex=Math.floor(Math.random()*HUMAN_ENCOUNTERS.length);
 }
 return nodes;
}
function initialItems(){return [Object.assign(makeItem('feng_sword'),{x:0,y:0}),Object.assign(makeItem('wood_armor'),{x:1,y:0}),Object.assign(makeItem('fire_talisman'),{x:3,y:0}),Object.assign(makeItem('qi_pill'),{x:4,y:0}),Object.assign(makeItem('gather_jade'),{x:4,y:1}),Object.assign(makeItem('purple_ring'),{x:6,y:0})];}
function newRun(force=false,sectId=null,startFloor=1){if(!sectId){beginHeroSelection(force);return;}if(current()&&!force&&!['defeat','victory'].includes(current().phase)){if(!confirm('Bắt đầu chuyến thám hiểm mới? Tiến trình chuyến hiện tại sẽ kết thúc.'))return;}if(state.battleTimer){clearTimeout(state.battleTimer);state.battleTimer=null;}syncMeta();state.pending=null;state.pendingSource=null;state.selected=null;reservePage=0;state.meta.battlesWon??=0;state.meta.heroRules=1;state.meta.unlockedHeroes??=[];state.meta.runs++;const floor=startFloor>=3&&(state.meta.maxFloor||1)>=3?3:1;const sect=sectFor(sectId),[startBagW,startBagH]=START_BAGS[Math.min(2,metaLv('bag_start'))],items=initialSectItems(sect,startBagW,startBagH);let heirloomNote='';if(metaLv('heirloom')>0&&state.meta.lastHeirloom&&itemDef(state.meta.lastHeirloom)){const h=makeItem(state.meta.lastHeirloom);let pos=null;for(let rot=0;rot<4&&!pos;rot++){h.rot=rot;for(let y=0;y<startBagH&&!pos;y++)for(let x=0;x<startBagW&&!pos;x++)if(canPlace(h,x,y,items,h.uid,startBagW,startBagH,null))pos={x,y};}if(pos){Object.assign(h,pos);items.push(h);heirloomNote=' Mang theo truyền thừa: '+itemDef(h.id).name+'.';}}const startRank=floor>=3?3:0,startExp=RANKS[startRank].need,st=buildStats(items,state.meta.atkBonus,state.meta.hpBonus,sect.id,startRank,metaLv('limit_break'));state.run={journey:state.meta.runs,region:floor,floorMod:rollFloorMod(floor),difficulty:nextDifficulty,sect:sect.name,sectId:sect.id,bagW:startBagW,bagH:startBagH,exp:startExp,rank:startRank,nodes:makeMap(floor,null,floor===3),enemyPoolVersion:2,bagLayoutVersion:2,currentNode:0,activeNode:null,selectedNode:1,visited:[0],completed:[0],phase:'map',items,reserve:[],npcPromises:{},gold:35+metaLv('gold')*10+(floor>=3?36:0),hp:st.hpMax,enemy:null,battleStarted:false,round:0,log:[],rewardOptions:[],shop:[],event:null,rerollsLeft:metaLv('reroll'),reviveUsed:false,blessingPending:true,potions:['hp_pot'],ascension:nextAscension||0};if(state.run.ascension>=4)state.run.gold=Math.max(0,state.run.gold-10);if(state.run.ascension>=9){state.run.hpPenaltyPct=(state.run.hpPenaltyPct||0)+.10;state.run.hp=Math.max(1,Math.min(state.run.hp,stats().hpMax));}if(state.run.ascension>=6)addCurseToBag(state.run,Math.random()<.5?'curse_tam_ma':'curse_da_am');if(heirloomNote)ledger(heirloomNote.trim(),'good');save();render();toast('Hành trình mới tại Tầng '+floor+' bắt đầu!'+(heirloomNote?' '+heirloomNote.trim():''));}
function statsForItems(items){let hp=100+state.meta.hpBonus;items.forEach(it=>{hp+=(itemDef(it.id).stats.hp||0);});return {hp};}
const RIVAL_TEMPLATES=[
 ['Thạch Sanh','Thánh Gióng',1,['feng_sword','sword_manual','gather_jade','wood_armor']],
 ['An Dương Vương','Lạc Long Quân',6,['blood_blade','fire_talisman','gather_jade','blood_ring']],
 ['Tiên Dung','Mẫu Liễu Hạnh',2,['feng_sword','qi_pill','bronze_cauldron','cold_pendant']],
 ['Yết Kiêu','Sơn Tinh',8,['feng_sword','iron_armor','diamond_talisman','qi_pill']],
 ['Mỵ Châu','Thủy Tinh',3,['thunder_sword','ice_manual','gather_jade','qi_pill']],
 ['Từ Đạo Hạnh','Chử Đồng Tử',9,['feng_sword','thunder_talisman','gather_jade','purple_ring']]
];
// Portrait atlas and map atlas have different ordering. Map cells 8–15 are beasts/objects, not humans.
const RIVAL_ART=[{portrait:13,sprite:13},{portrait:10,sprite:10},{portrait:14,sprite:14},{portrait:11,sprite:11},{portrait:15,sprite:15},{portrait:9,sprite:9}];
function mcIdentity(i){return {portrait:`Assets/mc/face/${i}.webp`,sprite:`Assets/mc/MapSprites/mc-map-${String(i).padStart(2,'0')}.webp`};}
function rivalImage(a,kind='MapSprites'){const art=mcIdentity((RIVAL_ART[a.id]||RIVAL_ART[0]).portrait);return kind==='MapSprites'?art.sprite:art.portrait;}
function encounterArt(base){if(base.human){const sprite=`Assets/npc/MapSprites/npc-map-${String(base.map).padStart(2,'0')}.webp`,portrait=`Assets/npc/Portraits/npc-${String(base.portrait).padStart(2,'0')}.webp`;return {sprite,portrait};}return {sprite:base.sprite,portrait:base.portrait||base.sprite};}
const LEGACY_BEAST_NAMES={"Ngân Nguyệt Lang": "Sói Trăng", "Huyền Giáp Trư": "Lợn Rừng Bọc Giáp", "Thanh Lân Xà": "Rắn Vảy Xanh", "Hắc Hùng Yêu": "Gấu Đen Bọc Đá", "Xích Vĩ Hồ": "Cáo Đuôi Đỏ", "Bích Không Ưng": "Chim Ưng Trời Xanh", "Bạch Lôi Hổ": "Hổ Sấm Trắng", "Viêm Văn Báo": "Báo Lửa", "Kim Mao Sư": "Sư Tử Bờm Vàng", "Hàn Linh Lộc": "Hươu Băng", "Hắc Vũ Nha": "Quạ Đen", "Tử Vĩ Yêu Hồ": "Cáo Đuôi Tím", "Kiếm khách Thanh Sam": "Tay gươm áo xanh", "Hộ pháp Bạch Mi": "Võ sĩ mày bạc", "Thổ phỉ Hồng Y": "Kẻ cướp áo đỏ", "Thư sinh Trận Sư": "Thầy bùa giữ đường"};
function syncEnemyArt(r){const e=r.enemy;if(!e)return;if(LEGACY_BEAST_NAMES[e.name])e.name=LEGACY_BEAST_NAMES[e.name];if(e.rivalId!==undefined){const a=r.rivals.find(a=>a.id===e.rivalId);if(a){e.sprite=rivalImage(a);e.portrait=rivalImage(a,'Portraits');e.art='cultist';e.human=true;e.name=a.name;e.kind=a.sect;}return;}const human=HUMAN_ENCOUNTERS.find(b=>b.name===e.name)||((e.name==='Kẻ cướp đường')?HUMAN_ENCOUNTERS[6]:null);const base=human||ENEMIES.find(b=>b.name===e.name)||INNER_BOSSES.find(b=>b.name===e.name);if(base){Object.assign(e,encounterArt(base));e.human=!!base.human;e.style=base.style||e.style;e.art=base.art;const n=r.nodes.find(n=>n.id===r.activeNode);const pool=base.human?HUMAN_ENCOUNTERS:BEAST_ENEMIES;const idx=pool.indexOf(base);if(n&&['battle','elite'].includes(n.type)&&['battle','reward'].includes(r.phase)&&idx>=0)n.enemyIndex=idx;}}

function layoutScore(items,owner=current()){
 const player=owner===current(),sid=sectFor(owner?.sectId||owner?.sect||owner?.kind).id;
 const st=buildStats(items,player?state.meta.atkBonus:0,player?state.meta.hpBonus:0,sid,player?(owner.rank||0):0);
 const skills=items.map(it=>({it,q:linkedSkill(it,items,owner,st)})).filter(x=>x.q);
 const basicAtk=Math.max(5,st.atk);
 const critFactor=1+Math.min(.45,st.crit)*.65;
 const naturalRegen=1+Math.floor(st.qi/12);
 const demand=skills.filter(q=>!q.once).reduce((n,x)=>n+(x.q.cost||0)/(x.q.cd||1),0);
 const generation=skills.reduce((n,x)=>n+(x.q.energy||0)/(x.q.cd||1),0);
 const supply=naturalRegen+generation*.82;
 const energyFactor=demand>0?Math.max(.38,Math.min(1,(supply+.25)/(demand+.25))):1;
 let damageDps=Math.max(1,basicAtk*.78-4)*.5*critFactor,dotDps=0,controlDps=0,healDps=0,shieldDps=0,drainDps=0,buffDps=0;
 for(const {q} of skills){
  const cd=Math.max(1,q.cd||1),eff=q.cost?energyFactor:1;
  if(q.damage)damageDps+=Math.max(1,q.damage-4*(1-(q.pierce||0)))/cd*eff*critFactor;
  if(q.burn)dotDps=Math.max(dotDps,4*q.burn/cd*eff*.72);
  if(q.stun)controlDps+=q.stun/cd*eff;
  if(q.heal)healDps+=q.heal/(q.once?32:cd)*eff*(sid==='alchemy'?1.08:1);
  if(q.shield)shieldDps+=q.shield/cd*eff*.62*(sid==='guard'?1.12:1);
  if(q.drain&&q.damage)drainDps+=q.damage/cd*q.drain*eff*.7;
  if(q.buff)buffDps+=(q.buff*1.5)/Math.max(8,cd*2);
 }
 const energyValue=Math.min(demand,naturalRegen)*1.6+Math.min(st.qi,12)*.12+Math.min(generation,Math.max(0,demand-naturalRegen))*2.1;
 const defenseValue=st.def*2.15+st.hpMax*.14;
 const offenseValue=(damageDps*3.05+dotDps*2.2+Math.min(1/3,controlDps)*2.4+buffDps*2.0);
 const sustainValue=(healDps*3.2+shieldDps*2.8+drainDps*2.5);
 const spaceCost=items.reduce((n,it)=>n+shapeOf(it).length,0)*.58;
 const health=owner&&Number.isFinite(owner.hp)?Math.max(0,Math.min(1,owner.hp/Math.max(1,buildStats(owner.items||[],player?state.meta.atkBonus:0,player?state.meta.hpBonus:0,sid,player?(owner.rank||0):0).hpMax))):1;
 const survivalWeight=1+(sid==='guard'?.18:sid==='alchemy'?.12:0)+(1-health)*.25;
 const fBonus=fusionLinks(items).reduce((n,l)=>n+(itemDef(l.outId).rarity==='mythic'?14:8),0);
 let hasteBonus=0;for(const it of items){if(!ACTIVE[it.id]?.haste)continue;for(const o of items)if(o.uid!==it.uid&&ACTIVE[o.id]&&adjacent(it,o))hasteBonus+=2.5;}
 return offenseValue+(sustainValue+defenseValue)*survivalWeight+energyValue+fBonus+hasteBonus-spaceCost;
}
function layoutCompactPenalty(items){let mx=0,my=0;for(const it of items)for(const [x,y] of shapeOf(it)){mx=Math.max(mx,it.x+x+1);my=Math.max(my,it.y+y+1);}return mx*my*.0025+my*.004;}
function rivalLayoutScore(items,a){return layoutScore(items,a);}
function rivalBestPlacement(a,item,baseItems=a.items){let best=null;const seen=new Set();for(let rot=0;rot<4;rot++){item.rot=rot;const sig=shapeOf(item).map(p=>p.join(',')).sort().join(';');if(seen.has(sig))continue;seen.add(sig);for(let y=0;y<6;y++)for(let x=0;x<7;x++){if(!canPlace(item,x,y,baseItems,item.uid,7,6,null))continue;const placed={...item,x,y,rot},candidate=[...baseItems,placed],score=rivalLayoutScore(candidate,a)-layoutCompactPenalty(candidate);if(!best||score>best.score)best={x,y,rot,score,items:candidate};}}return best;}
function rivalAdd(a,id){const item=makeItem(id),best=rivalBestPlacement(a,item,a.items);if(!best)return false;Object.assign(item,{x:best.x,y:best.y,rot:best.rot});a.items.push(item);return true;}
function rivalPlanAcquisition(a,id){const baseScore=rivalLayoutScore(a.items,a)-layoutCompactPenalty(a.items);let best=null;const weakest=a.items.map((it,i)=>({i,score:bagItemPriority(it,a.items,a)})).sort((x,y)=>x.score-y.score).slice(0,3).map(x=>x.i);const removals=[-1,...weakest];for(const removeIndex of removals){const baseItems=removeIndex<0?a.items:a.items.filter((_,i)=>i!==removeIndex);const item=makeItem(id),candidate=rivalBestPlacement(a,item,baseItems);if(!candidate)continue;const gain=candidate.score-baseScore-(removeIndex>=0?.55:0);if(!best||gain>best.gain)best={...candidate,gain,removeIndex,id};if(removeIndex===-1&&gain>1.5)break;}return best&&best.gain>.35?best:null;}
function rivalApplyPlan(a,plan){if(!plan)return false;const oldMax=rivalStats(a).hpMax,ratio=a.hp/Math.max(1,oldMax);a.items=plan.items.map(it=>({...it}));const max=rivalStats(a).hpMax;a.hp=Math.max(1,Math.min(max,Math.round(ratio*max)));return true;}
function rivalAcquire(a,id){const plan=rivalPlanAcquisition(a,id);return plan?rivalApplyPlan(a,plan):false;}
function rivalBestOffer(a,ids,budget=Infinity){let best=null;const seen=new Set(),base=rivalLayoutScore(a.items,a)-layoutCompactPenalty(a.items);for(const id of ids){if(seen.has(id)||!itemDef(id)||itemDef(id).cat==='stone')continue;seen.add(id);const price=priceOf(id);if(price>budget)continue;const plan=rivalPlanAcquisition(a,id);if(!plan)continue;const utility=plan.gain-(Number.isFinite(budget)?price*.055:0);if(utility>0&&(!best||utility>best.utility))best={...plan,utility,price};}return best;}
function rivalOffers(a,count=3){const pool=ITEMS.filter(x=>x.cat!=='stone').map(x=>x.id),offers=[];while(offers.length<count&&offers.length<pool.length){const id=randomItem(['low_stone','mid_stone',...offers],a.sect);if(!offers.includes(id))offers.push(id);}return offers;}
function rivalUsedCells(a){return a.items.reduce((n,it)=>n+shapeOf(it).length,0);}
function rivalStats(a){return buildStats(a.items,0,0,sectFor(a.sect).id);}
function rivalPower(a){const st=rivalStats(a),build=layoutScore(a.items,a);return Math.round(build*.88+Math.max(0,Math.min(1,a.hp/Math.max(1,st.hpMax)))*3);}
function migratePeacefulRun(r){
 if(r.npcRules!==1){
  r.npcRules=1;r.claims={};r.rivalChoice=null;
  const n=r.nodes.find(x=>x.id===r.activeNode);
  if(n&&(r.phase==='rival'||(['battle','prepare'].includes(r.phase)&&r.enemy?.rivalId!==undefined))){
   r.enemy=null;r.combat=null;r.battleStarted=false;r.round=0;
   if(n.type==='boss')r.phase='finalboss';else continueLocation(n);
  }
 }
 if(r.enemy?.ghost){Object.assign(r.enemy,trainingAppearance());}
}
function trainingAppearance(){
 const model=ENEMIES.find(x=>x.art==='golem')||ENEMIES[0];
 return {name:'Thú tập trận',kind:'Mô phỏng hành trang',human:false,sprite:model.sprite,portrait:model.portrait,art:model.art};
}
function initRivals(r){
 if(!Array.isArray(r.rivals)||!r.rivals.length){
  r.rivalTurn=0;r.rivalLog=[];r.claims={};
  r.rivals=RIVAL_TEMPLATES.map(([name,sect,art,ids],i)=>{const a={id:i,name,sect,art:RIVAL_ART[i].portrait,node:0,items:[],hp:100,gold:20,alive:true,steps:0,history:[],temperament:['cautious','bold','merchant'][Math.floor(Math.random()*3)],last:'Chuẩn bị khởi hành'};(r.difficulty==='easy'?ids.slice(0,-1):ids).forEach(id=>rivalAdd(a,id));if(r.difficulty==='hard')rivalAdd(a,'qi_pill');if(r.region>=2){['qi_pill','gather_jade','blood_ring','thunder_sword'].forEach(id=>rivalAdd(a,id));if(r.region>=3)rivalAdd(a,'iron_armor');if(r.region>=4)rivalAdd(a,'ancient_sword');a.gold+=20*(r.region-1);a.name=['Lê Lợi','Thục Phán','Công Chúa Tiên Dung','Lý Thường Kiệt','Âu Cơ','Nguyễn Minh Không'][i];}a.hp=rivalStats(a).hpMax;return a;});
  return;
 }
 r.rivalTurn=Number.isFinite(Number(r.rivalTurn))?Math.max(0,Math.floor(Number(r.rivalTurn))):0;
 r.rivalLog=Array.isArray(r.rivalLog)?r.rivalLog:[];
 r.claims=r.claims&&typeof r.claims==='object'&&!Array.isArray(r.claims)?r.claims:{};
 r.rivals=r.rivals.map((raw,i)=>{
  const a=raw&&typeof raw==='object'?raw:{};
  const t=RIVAL_TEMPLATES[i]||RIVAL_TEMPLATES[0];
  a.id=Number.isInteger(a.id)?a.id:i;
  a.name=typeof a.name==='string'&&a.name?a.name:t[0];
  a.sect=sectFor(typeof a.sect==='string'?a.sect:t[1]).name;
  a.art=RIVAL_ART[a.id]?.portrait??t[2];
  a.node=Number.isFinite(Number(a.node))?Math.max(0,Math.min(10,Math.floor(Number(a.node)))):0;
  a.items=Array.isArray(a.items)?a.items.filter(it=>it&&ITEMS.some(d=>d.id===it.id)):[];
  if(!a.items.length){a.items=[];t[3].forEach(id=>rivalAdd(a,id));}
  a.gold=Number.isFinite(Number(a.gold))?Math.max(0,Number(a.gold)):20;
  a.alive=a.alive!==false;
  a.steps=Number.isFinite(Number(a.steps))?Math.max(0,Math.floor(Number(a.steps))):0;
  a.history=Array.isArray(a.history)?a.history:[];
  a.last=typeof a.last==='string'?a.last:'Đang thám hiểm';
  const maxHp=rivalStats(a).hpMax;
  a.hp=Number.isFinite(Number(a.hp))?Math.max(0,Math.min(maxHp,Number(a.hp))):maxHp;
  if(a.hp<=0)a.alive=false;
  return a;
 });
}
function rivalLog(msg){const r=current();r.rivalLog.unshift(msg);r.rivalLog=r.rivalLog.slice(0,18);}
function estimateRivalEncounter(a,foe){const st=rivalStats(a),skills=a.items.map(i=>linkedSkill(i,a.items,a,st)).filter(Boolean),need=skills.reduce((n,q)=>n+(q.cost||0)/q.cd,0),supply=1+Math.floor(st.qi/12)+skills.reduce((n,q)=>n+(q.energy||0)/q.cd,0)*.8,energy=Math.min(1,supply/Math.max(.1,need));const basic=Math.max(5,st.atk);const dps=Math.max(1,basic*.78-foe.def)/2+skills.reduce((n,q)=>n+(q.damage?Math.max(1,q.damage-foe.def*(1-(q.pierce||0)))/q.cd*energy:0),0);const turns=Math.max(2,Math.ceil(foe.maxHp/Math.max(1,dps)));const hazard=foe.art==='snake'||foe.style==='fire'?1.28:foe.art==='cultist'||foe.boss?1.2:1.1;const damage=Math.max(1,foe.atk-st.def)*Math.floor(turns/2)*hazard;const sustain=skills.reduce((n,q)=>n+((q.heal||0)+(q.shield||0))/(q.once?Math.max(1,turns):q.cd)*energy,0)*turns*.55;return Math.max(3,Math.round(damage-sustain));}
function rivalRouteScore(a,id,r){
 const n=r.nodes[id],st=rivalStats(a),hp=a.hp/Math.max(1,st.hpMax),power=rivalPower(a),used=rivalUsedCells(a),hasHeal=a.items.some(it=>ACTIVE[it.id]?.heal||itemDef(it.id).cat==='cauldron'),hasShield=a.items.some(it=>ACTIVE[it.id]?.shield)||st.def>=8;
 let score=Math.random()*.28;const personality=a.temperament||'balanced';if(personality==='cautious'&&n.type==='rest')score+=.2;if(personality==='bold'&&['battle','elite'].includes(n.type)&&hp>.78)score+=.18;if(personality==='merchant'&&['merchant','treasure'].includes(n.type))score+=.18;
 if(n.type==='rest'){score+=hp<.9?( .9-hp)*(hasHeal?3.7:4.2):-.18;if(sectFor(a.sect).id==='alchemy')score+=.12;}
 if(n.type==='treasure'&&!r.claims[id]&&!n.completed&&id!==r.currentNode)score+=1.0+(used<27?.22:0)+(power<70?.18:0);
 if(n.type==='merchant'&&a.gold>=10)score+=.35+(used>28?.28:0)+(a.items.length<7?.15:0);
 if(n.type==='event')score+=.3+(sectFor(a.sect).id==='alchemy'?.08:0);
 if(n.type==='battle'||n.type==='elite'){const foe=createEnemy(n),risk=estimateRivalEncounter(a,foe);score+=(n.type==='elite'?.65:.55)-Math.max(0,risk/Math.max(1,a.hp)-.12)*2.8;if(risk>=a.hp)score-=1.2;}
 if(n.type==='boss')score+=.12;
 const sid=sectFor(a.sect).id;
 if((sid==='sword'||sid==='ice')&&n.type==='elite'&&hp>.82)score+=.18;
 if(sid==='fire'&&n.type==='battle'&&hp>.72)score+=.16;
 if(sid==='guard'&&n.type==='elite'&&hasShield&&hp>.85)score+=.2;
 if(sid==='talisman'&&(n.type==='treasure'||n.type==='merchant'))score+=.16;
 if(sid==='alchemy'&&n.type==='rest'&&hp<.95)score+=.2;
 return score;
}
function advanceRivals(holdNode=null){
 const r=current();initRivals(r);r.rivalTurn++;r.mapDuel=null;
 for(const a of r.rivals){
  if(!a.alive||a.node===10||a.node===holdNode)continue;
  const choices=edges().filter(([x])=>x===a.node).map(e=>e[1]);if(!choices.length)continue;
  const weighted=choices.map(id=>({id,w:rivalRouteScore(a,id,r)})).sort((x,y)=>y.w-x.w);a.node=weighted[0].id;a.steps++;a.history.push(a.node);const n=r.nodes[a.node];let note='đi qua';
  if(n.type==='rest'){const before=a.hp;a.hp=Math.min(rivalStats(a).hpMax,a.hp+Math.max(22,Math.round(rivalStats(a).hpMax*.24)));note='tĩnh dưỡng tại';if(a.hp>before)note='hồi '+(a.hp-before)+' máu tại';}
  else if(n.type==='merchant'){const offers=rivalOffers(a,3),plan=rivalBestOffer(a,offers,a.gold);if(plan){const old=plan.removeIndex>=0?itemDef(a.items[plan.removeIndex].id).name:null;rivalApplyPlan(a,plan);a.gold-=plan.price;note='đổi '+(old?old+' lấy ':'mua ')+itemDef(plan.id).name+' ở';}else note='xem hàng nhưng không tìm được món đáng đổi ở';}
  else if(n.type==='treasure'){
   if(!r.claims[n.id]&&!n.completed&&n.id!==r.currentNode){const offers=rivalOffers(a,3),plan=rivalBestOffer(a,offers);if(plan){rivalApplyPlan(a,plan);r.claims[n.id]={name:a.name,item:plan.id};note='đoạt '+itemDef(plan.id).name+' tại';}else note='bỏ qua rương đồ không hợp trang bị tại';}
   else note=n.id===r.currentNode&&!r.claims[n.id]?'chạm trán ngươi tại':'tìm thấy rương đã mở ở';
  }
  else if(n.type==='battle'||n.type==='elite'){
   const foe=createEnemy(n),risk=estimateRivalEncounter(a,foe),damage=Math.max(3,Math.round(risk*(.85+Math.random()*.3)));a.hp-=damage;
   if(a.hp<=0){a.hp=0;a.alive=false;note=(n.type==='elite'?'bị thổ phỉ đánh bại tại':'bị yêu thú loại tại');}
   else{a.gold+=8+stageOf(n)*3;const offers=rivalOffers(a,3),plan=rivalBestOffer(a,offers);if(plan){const old=plan.removeIndex>=0?itemDef(a.items[plan.removeIndex].id).name:null;rivalApplyPlan(a,plan);note=(n.type==='elite'?'đánh bại thổ phỉ, đổi ':'hạ yêu thú, nhặt ')+(old?itemDef(plan.id).name+' thay '+old:itemDef(plan.id).name)+' tại';}else note=(n.type==='elite'?'đánh bại thổ phỉ tại':'hạ yêu thú tại');}
  }
  else if(n.type==='event'){a.gold+=5;note='gặp cơ hội ở';}
  else if(n.type==='boss')note='đến đài quyết chiến ở';
  a.last=note+' '+n.label;rivalLog(a.name+' '+a.last+'.');
 }
 // Resolve at most one autonomous duel each turn, away from the player's arrival point.
 const groups={};for(const a of r.rivals)if(a.alive&&a.node!==r.currentNode&&a.node!==10)(groups[a.node]??=[]).push(a);
 for(const group of Object.values(groups)){if(group.length<2||Math.random()>.38)continue;const [a,b]=group.sort(()=>Math.random()-.5),pa=rivalPower(a)*(.8+Math.random()*.4),pb=rivalPower(b)*(.8+Math.random()*.4),win=pa>=pb?a:b,lose=win===a?b:a;win.hp=Math.max(1,win.hp-12);lose.hp=0;lose.alive=false;win.gold+=Math.floor(lose.gold/2);const offers=lose.items.slice().sort((x,y)=>rivalLayoutScore([x],win)-rivalLayoutScore([y],win)).map(x=>x.id);const plan=rivalBestOffer(win,offers);if(plan)rivalApplyPlan(win,plan);win.last='đánh bại '+lose.name;lose.last='bị '+win.name+' loại';r.mapDuel={node:win.node,winner:win.name,loser:lose.name,turn:r.rivalTurn};rivalLog(win.name+' đánh bại '+lose.name+' tại '+nodeLabel(win.node)+(plan?' và đoạt '+itemDef(plan.id).name:'')+'.');break;}
}
function resolveFinalRivals(){const candidates=rivalsAt(10).sort((a,b)=>rivalPower(b)*(.85+b.hp/rivalStats(b).hpMax*.15)-rivalPower(a)*(.85+a.hp/rivalStats(a).hpMax*.15));if(candidates.length<2)return;const champion=candidates[0];for(const a of candidates.slice(1)){a.alive=false;a.hp=0;a.last='Bị '+champion.name+' loại tại đài';champion.hp=Math.max(1,champion.hp-Math.max(4,Math.round(rivalPower(a)*.07)));rivalLog(champion.name+' loại '+a.name+' tại vòng giao đấu.');}champion.last='Thắng vòng giao đấu';}
function rivalsAt(id){return (current().rivals||[]).filter(a=>a.alive&&a.node===id);}
function rivalEnemy(a,boss=false){const st=rivalStats(a);return {name:a.name,kind:'Đối thủ',art:'cultist',human:true,sprite:rivalImage(a),portrait:rivalImage(a,'Portraits'),desc:'Đối thủ có hành trang riêng.',maxHp:st.hpMax,hp:Math.max(1,a.hp),atk:st.atk,def:st.def,crit:st.crit,qi:st.qi,boss,rivalId:a.id,sect:a.sect,items:clone(a.items)};}
function beginRival(a,boss=false){const r=current();r.enemy=rivalEnemy(a,boss);r.phase='battle';r.battleStarted=false;r.combat=null;r.round=0;addLog('Giao đấu với '+a.name+' · '+a.sect+'.','bad');startAutoBattle();}
function continueLocation(n){const r=current();if(n.type==='battle'||n.type==='elite'||n.type==='boss'){r.phase='prepare';r.enemy=createEnemy(n);r.battleStarted=false;r.combat=null;r.round=0;}else if(n.type==='treasure'){r.phase='treasure';r.rewardOptions=rollRewards();}else if(n.type==='merchant'){r.phase='merchant';r.pocketShop=rollPockets(r);r.shop=rollShop();r.shopRefreshed=false;r.shopHealed=false;r.shopPotionBought=false;r.shopReforged=false;r.shopEnchanted=false;r.shopPotion=randomPotionId();}else if(n.type==='event'){r.phase='event';r.event=rollEvent();}else if(n.type==='rest')r.phase='rest';}
function fusionPreview(){
 const pairs=fusionLinks();
 if(!pairs.length)return '';
 return '<div class="merge-note"><strong>Thắng trận sẽ tự ghép</strong>'+pairs.map(({a,b,recipeIndex})=>
 '<div>'+[a,b].map(i=>esc(itemDef(i.id).name)).join(' + ')+' → <b>'+esc(resultName(recipeIndex))+'</b></div>').join('')+
 '<small>Muốn giữ nguyên liệu? Chọn món trong túi rồi bấm Khóa ghép. Cần đủ chỗ cho món mới.</small></div>';
}
function launchBattle(){const r=current();resetReserveCredit();if(!['prepare','finalboss'].includes(r.phase)||state.pending)return;playCue(r.phase==='finalboss'||nodeById(r.activeNode)?.type==='elite'?'boss':'battle_start');if(r.phase==='finalboss')r.enemy=createEnemy(nodeById(r.activeNode));r.phase='battle';r.combat=null;r.battleStarted=false;r.round=0;startAutoBattle();}
function nodeById(id){return current().nodes.find(n=>n.id===id);}
function connected(id){return edges().some(([a,b])=>a===current().currentNode&&b===id);}
function availableNode(n){return n.id!==0&&!n.visited&&connected(n.id)&&current().phase==='map';}
function typeForNode(n){return n.type;}
function chooseNode(id){const n=nodeById(id);if(!n||!availableNode(n))return;current().selectedNode=id;save();render();}
function enterNode(id){resetReserveCredit();const n=nodeById(id);if(!n||!availableNode(n))return;if(state.pending){toast('Hãy đặt hoặc hủy vật phẩm đang cầm.');return;}current().currentNode=id;current().activeNode=id;current().selectedNode=null;n.visited=true;current().visited.push(id);state.selected=null;state.pending=null;state.pendingSource=null;ledger(`Đã đặt chân đến ${n.label}.`,'muted');
 if(n.type==='boss'){current().phase='finalboss';}else continueLocation(n);save();render();}

function stageOf(node){return node.id>=11||node.id===10&&node.depth===7?node.depth:([0,1,1,2,2,2,3,3,4,4,5][node.id]??1);}
function priceOf(id){const d=itemDef(id);if(d?.curse)return 0;return ({banh_chung:7,trong_dong:19,no_go:17,ao_to:10,low_stone:7,mid_stone:15,qi_pill:8,spring_pill:13,gather_jade:9,cold_pendant:14,purple_ring:12,bronze_cauldron:16,ancient_sword:26,cloud_robe:21,gold_cauldron:22,five_orb:22,seven_star:22,ice_manual:22,fire_fox:23,earth_seal:17,mountain_cauldron:18,earth_blade:25,haste_bell:24,shield_hammer:25,venom_gourd:18,cursed_mirror:23,mythic_thunder_sword:42,mythic_blood_blade:42,mythic_alchemy_cauldron:44,mythic_mountain_hammer:44,mythic_frost_robe:40,mythic_star_array:45,jade_flute:18,soul_lantern:16,iron_fan:16,spirit_boots:17,lotus_mirror:24,dragon_spear:25,ruby_gem:9,amber_gem:9,venom_gem:10,frost_gem:10,sect_sword_scabbard:26,sect_fire_cauldron:26,sect_alchemy_satchel:25,sect_guard_bastion:26,sect_ice_hairpin:25,sect_talisman_brush:25})[id]??(d.rarity==='mythic'?42:d.rarity==='epic'?22:d.rarity==='rare'?15:10);}
function salePrice(id){const d=itemDef(id);if(d?.curse)return 0;return d.stats.gold||Math.max(2,Math.floor(priceOf(id)*.4));}
function migrateEncounterPools(r){if(!r||r.enemyPoolVersion>=2)return;for(const n of r.nodes||[]){const old=Number.isInteger(n.enemyIndex)?n.enemyIndex:((n.id*17+(r.journey||1)*13)%5);if(n.type==='battle')n.enemyIndex=old===4?3:old===3?0:Math.max(0,Math.min(2,old));else if(n.type==='elite')n.enemyIndex=([0,1,2,6,4][old]??(n.id%HUMAN_ENCOUNTERS.length));}r.enemyPoolVersion=2;}
function enemyBaseFor(node){if(node.type==='boss')return INNER_BOSSES[node.innerBoss]||ENEMIES[5];const pool=node.type==='elite'?HUMAN_ENCOUNTERS:BEAST_ENEMIES;const idx=Number.isInteger(node.enemyIndex)&&node.enemyIndex>=0&&node.enemyIndex<pool.length?node.enemyIndex:((node.id*17+(current()?.journey||1)*13)%pool.length);return pool[idx];}
function isCombatNode(n){return ['battle','elite','boss'].includes(n.type);}
function encounterLabel(n){if(!isCombatNode(n))return NODE_NAMES[n.type]||'Khởi hành';const b=enemyBaseFor(n);return n.type==='boss'?'Yêu vương · trùm':b.human?'Thổ phỉ trấn thủ':'Yêu thú chiếm đường';}
function nodeVisual(n){if(isCombatNode(n)){const e=enemyBaseFor(n);return encounterArt(e).sprite;}const typeArt={treasure:13,event:14,rest:15};if(typeArt[n.type]!==undefined)return `Assets/npc/MapSprites/npc-map-${typeArt[n.type]}.webp`;const i=n.type==='merchant'?2:(MAP_LANDMARKS[n.id]??0);return `Assets/Locations/Landmarks/landmark-${String(i).padStart(2,'0')}.webp`;}
function rivalApproach(){return []}
function createEnemy(node){const base=enemyBaseFor(node),stage=Math.min(5,stageOf(node)),isBoss=node.type==='boss',isHuman=!!base.human,reg=current()?.region||1,scale=difficulty(current()).scale;// Legacy maps keep the previous formulas through the end of the saved floor.
 const legacy=!trail(),delta=Math.max(0,reg-2);
 const hpFloor=reg<=1?1:legacy?1.55*1.32**delta:1.68*1.26**Math.min(4,delta)*(1+.20*Math.max(0,delta-4));
 const atkFloor=reg<=1?1:legacy?1.35*1.22**delta:1.50*1.19**Math.min(4,delta)*(1+.15*Math.max(0,delta-4));
 const defFloor=reg<=1?0:legacy?2+delta*2:2+Math.min(8,delta*2)+Math.floor(Math.max(0,delta-4)/2);
 const bossHp=reg<=1&&!legacy?1.65:reg<=1?1.52:legacy?1.45*1.30**delta:1.55*(delta?1.12:1)*1.20**Math.min(4,delta)*(1+.20*Math.max(0,delta-4));
 const bossAtk=reg<=1&&!legacy?1.31:reg<=1?1.28:legacy?1.38*1.20**delta:1.43*(delta?1.08:1)*1.15**Math.min(4,delta)*(1+.15*Math.max(0,delta-4));
 const asc=current()?.ascension||0;
 const ascHp=(asc>=1?1.1:1)*(asc>=8&&(isBoss||node.type==='elite')?1.2:1);
 const ascAtk=(asc>=2?1.1:1)*(asc>=10?1.15:1);
 const longBossHp=longRoute(current())&&isBoss?1+Math.min(3,Math.max(0,reg-1))*.06:1,longBossAtk=longRoute(current())&&isBoss?1+Math.min(3,Math.max(0,reg-1))*.03:1;
 const pressureHp=isBoss?1.25:node.type==='elite'?1.24:1.12+Math.min(4,stage-1)*.035,pressureAtk=isBoss?1.20:node.type==='elite'?1.23:1.14+Math.min(4,stage-1)*.035;
 const mult=(isBoss?bossHp*longBossHp:(1+(stage-1)*(reg===1&&!legacy?.16:.23)+(node.type==='elite'?.22:0))*hpFloor)*scale*ascHp*pressureHp;
 const atkMult=(isBoss?bossAtk*longBossAtk:(1+(stage-1)*.17+(node.type==='elite'?.18:0))*atkFloor)*scale*ascAtk*pressureAtk;
 const {sprite,portrait}=encounterArt(base);return {name:base.name,kind:isBoss?'Trùm · Hồi '+reg+' · '+base.kind:base.kind,art:base.art,tactic:base.tactic||null,style:base.style,human:isHuman,sprite,portrait,desc:base.desc+(isBoss?" · "+bossAspect(node).desc:""),aspect:isBoss?(node.aspect||"fire"):null,maxHp:Math.round(base.hp*mult),hp:Math.round(base.hp*mult),atk:Math.round(base.atk*atkMult),def:Math.round(base.def+(stage-1)*.5+(node.type==='elite'?1:0)+defFloor),boss:isBoss};}
function rollRewards(){const a=[];while(a.length<3){const id=randomItem(a);if(!a.includes(id))a.push(id);}return a;}
function normalShopPrice(id,r=current()){return Math.round(priceOf(id)*((r?.ascension||0)>=3?1.2:1));}
function rollShop(){const count=3+metaLv('shop'),a=[],r=current(),sid=r?.sectId;const common=ITEMS.filter(d=>d.rarity==='common'&&d.cat!=='stone'&&d.cat!=='curse'&&(!d.sectOnly||d.sectOnly===sid));if(common.length)a.push(common[Math.floor(Math.random()*common.length)].id);while(a.length<count){const id=randomItem(['low_stone','mid_stone',...a]);if(!a.includes(id))a.push(id);}const deals=a.map(id=>({id,price:normalShopPrice(id,r)}));if(deals.length&&common.length)deals[0].price=Math.max(salePrice(deals[0].id)+1,Math.floor(deals[0].price*.8));return deals;}

const EVENTS=[
 [0,'Bạch hạc dẫn đường','Con hạc trắng nhả xuống một chiếc lông có khắc hình chim Lạc. Nó bay một quãng rồi quay lại, chờ ngươi bước theo.',[['Đi theo bạch hạc',{exp:3}],['Dừng lại hái lá thuốc',{hp:22}]]],
 [1,'Gánh hàng làng Gióng','Một bác phường rèn gánh bó tre ngà, lạc từ hội Gióng đến tận đây. Bác nhờ ngươi dẫn ra bến đò trước lúc trời tối.',[['Đưa bác xuống bến',{hp:-8,gold:15}],['Chỉ đường rồi rời đi',{}]]],
 [2,'Ẩn sĩ bên vách đá','Một lão nhân ngồi câu cá giữa biển mây, mời ngươi cùng luận đạo.',[['Luận đạo với ẩn sĩ',{exp:4}],['Dâng trà thay lời chào',{cost:7,dao:3}]]],
 [3,'Thuyền đồng mắc cạn','Trên mũi thuyền còn nguyên hình chim Lạc. Một tay chèo bằng đồng chỉ xuống khoang, nơi nước xoáy đang cuốn dần những rương gỗ.',[['Lội xuống tìm bảo vật',{hp:-12,kind:'item',pool:'equipment'}],['Vớt túi đồng',{gold:12}]]],
 [4,'Linh hồ lạc đàn','Một linh hồ nhỏ đứng giữa rừng lá đỏ, không ngừng vẫy đuôi.',[['Cho ăn lá thuốc',{cost:6,kind:'item',pool:'beast'}],['Để nó trở về rừng',{hp:12}]]],
 [5,'Kiếm khách thất lạc túi','Một kiếm khách đánh rơi túi đồng bên đường.',[['Trả lại túi đồ',{dao:2,exp:2}],['Nhận tiền cảm tạ',{gold:12}]]],
 [6,'Thổ phỉ bị thương','Một thổ phỉ bị yêu thú tập kích, đang cố băng bó chân mình.',[['Mua thuốc cho hắn',{cost:5,kind:'item'}],['Giúp hắn băng bó',{hp:-8,gold:10}],['Lặng lẽ rời đi',{}]]],
 [7,'Kim quang giữa trời','Một luồng kim quang chiếu xuống sườn núi, thể lực tuôn trào.',[['Hứng nắng sớm',{exp:4,hp:-8}],['Hứng nước thiêng',{gold:10}]]],
 [8,'Chủ quán ngủ quên','Chủ quán rượu đang ngủ gục. Một bình rượu nếp còn nguyên trên bàn.',[['Gọi chủ quán, mua rượu nếp',{cost:5,hp:36}],['Đánh thức rồi từ biệt',{exp:1}]]],
 [9,'Thỏ linh mắc bẫy','Một con thỏ linh bị vướng vào bẫy thợ săn.',[['Cắt dây giải cứu',{hp:-6,dao:2}],['Đổi lá thuốc lấy quà',{cost:7,kind:'item',pool:'beast'}]]],
 [10,'Dấu chân làng Gióng','Trong vết chân khổng lồ trên mặt đá, từng nét bùa sáng lên theo tiếng sấm. Ngươi chỉ kịp chép vài nét trước khi cơn mưa xóa sạch.',[['Học phép gọi sấm',{hp:-14,kind:'item',pool:'talisman'}],['Chép lại văn tự',{exp:2}]]],
 [11,'Suối trong sương','Dòng thác tinh khiết chảy qua khe đá, hơi nước mang thể lực.',[['Nghỉ hấp thu',{hp:35}],['Hứng nước thiêng',{gold:12}]]],
 [12,'Hang đá lạnh','Vách hang phát sáng từ những tinh thể hàn khí.',[['Khắc một mảnh tinh thạch',{hp:-12,gold:23}],['Luyện sức giữa trời rét',{exp:3}]]],
 [13,'Tiếng đàn bên suối','Một cây đàn nằm trên mỏm đá, dây đàn vẫn rung dù không gió.',[['Nghe điệu đàn xưa',{exp:3,hp:12}],['Dâng một nén hương',{cost:5,dao:2}]]],
 [14,'Sách võ thất lạc','Một cuốn sách cũ phát ra ánh vàng, từng trang ghi chú thế võ.',[['Học thử tàn quyển',{dao:3}],['Chọn một thế võ',{cost:8,kind:'item',pool:'scroll'}],['Bán cho thương nhân',{gold:14}]]],
 [15,'Sen nở đêm trăng','Hoa sen linh mọc giữa hồ tĩnh, chỉ nở vào một đêm trăng.',[['Hái cánh sen chế thuốc',{kind:'item',pool:'pill',hp:-8}],['Ngồi ngắm trăng',{hp:28}]]],
 [16,'Thế trận cổ','Một trận đồ khổng lồ hiện giữa vách núi.',[['Thử phá trận',{cost:10,kind:'item',pool:'formation'}],['Quan sát trận văn',{exp:3}]]],
 [17,'Chuông chùa Một Cột','Tiếng chuông vọng qua màn sương. Mỗi lần chuông ngân, một cánh sen đồng mở ra dưới chân ngươi.',[['Đứng dưới chuông cảm ngộ',{exp:4,hp:-10}],['Lắng nghe từ xa',{exp:1,hp:16}]]],
 [18,'Người múa gươm','Trên mỏm núi, một nữ tướng đang diễn luyện kiếm pháp.',[['Xin chỉ giáo',{cost:6,kind:'item',pool:'sword'}],['Ghi nhớ kiếm thế',{exp:2}]]],
 [19,'Giếng ngọc Cổ Loa','Một viên ngọc trai dưới đáy giếng bỗng sáng lên. Trong mặt nước, ngươi thấy bóng Mỵ Châu nhặt lại từng chiếc lông ngỗng.',[['Múc nước giếng',{hp:32}],['Góp tiền sửa giếng',{cost:5,dao:2}]]],
 [20,'Chợ đêm','Đèn lồng sáng rực, người bán đồ cổ đang dọn sạp.',[['Mua túi trang bị niêm kín',{cost:10,kind:'item',pool:'equipment'}],['Giúp dọn sạp',{gold:13}]]],
 [21,'Mạch ngọc lộ thiên','Linh ngọc xanh mọc xen giữa những rễ cây.',[['Khai thác nhẹ nhàng',{hp:-6,kind:'item',pool:'jade'}],['Nhặt mảnh vụn',{gold:9}]]],
 [22,'Rương trôi trên suối','Một rương đồ mắc kẹt giữa dòng nước xiết.',[['Kéo rương lại gần',{hp:-15,kind:'item'}],['Nhặt đồng trên bờ',{gold:12}]]],
 [23,'Di tích vườn thuốc','Một vườn thuốc hoang vẫn còn vài cây linh dược.',[['Hái linh dược',{hp:24}],['Đào rễ quý đem bán',{gold:16,hp:-5}]]],
 [24,'Tổ yêu nha','Một tổ chim đen lấp lánh trên vách đá.',[['Lấy dị vật khi chim rời tổ',{hp:-18,kind:'item',pool:'equipment'}],['Không quấy rầy',{}]]],
 [25,'Đêm hội Chử Đồng Tử','Đèn hoa trôi trên sông Hồng. Bên bến, một bà lão mời ngươi ăn bánh dày còn nóng, kể chuyện Tiên Dung gặp chàng đánh cá.',[['Thả đèn cầu an',{cost:6,dao:3}],['Mua bánh dày',{cost:4,hp:28}]]],
 [26,'Ánh gươm trong bão','Một tia kiếm quang chém xuyên mưa, rồi biến mất trong đá.',[['Tìm nguồn kiếm quang',{hp:-12,kind:'item',pool:'sword'}],['Cảm ngộ bên ngoài',{exp:3}]]],
 [27,'Đoàn xe gặp nạn','Một đoàn xe gãy bánh giữa đường núi.',[['Giúp sửa xe',{hp:-10,gold:20}],['Mua hàng còn nguyên',{cost:8,kind:'item'}]]],
 [28,'Hang đá tím','Các tinh thể tím phản chiếu bóng ngươi khắp động.',[['Lấy một tinh thể',{cost:5,kind:'item',pool:'ring'}],['Hấp thu chút thể lực',{exp:2,hp:10}]]],
 [29,'Cửa đá Kim Quy','Sau thác nước hiện ra cánh cửa chạm hình rùa vàng. Một khe nhỏ giữa mai rùa vừa đủ để đặt đồng.',[['Hiến đồng mở cửa',{cost:12,kind:'item',pool:'rare'}],['Đọc văn tự trên cửa',{dao:2,exp:1}]]],
 [22,'Đàn Tế Cổ Bị Nguyền','Một chiếc rương sơn son đặt trên bệ đá phủ đầy phù chú đen. Ánh vàng và linh khí bảo vật tỏa ra mê hoặc.',[['Đoạt Bảo vật & +25 đồng',{gold:25,gainRelic:true,curse:true}],['Chỉ lấy túi đồng ngoài rìa',{gold:12}],['Rời đi an toàn',{}]]],
 [28,'Kho Tàng Yêu Giới','Giữa hang đá chất đầy binh khí Sử Thi nhưng ám đầy oán khí ngàn năm.',[['Lấy trang bị Sử Thi',{kind:'item',pool:'epic',curse:true}],['Nghỉ chân xua oán khí',{hp:20,exp:2}]]]
];
function eventDesc(c){const out=[];if(c.cost)out.push('-'+c.cost+' đồng');if(c.hp)out.push((c.hp>0?'+':'')+c.hp+' HP');if(c.gold)out.push('+'+c.gold+' đồng');if(c.dao)out.push('+'+c.dao+' Điểm tài');if(c.exp)out.push('+'+c.exp+' kinh nghiệm thêm');if(c.gainRelic)out.push('Nhận 1 Bảo vật ngẫu nhiên');if(c.kind==='item')out.push('Nhận 1 '+({beast:'linh vật',equipment:'trang bị',sword:'kiếm/đao',pill:'thuốc',formation:'trận bàn',jade:'linh ngọc',ring:'nhẫn',scroll:'tâm pháp',talisman:'phù chú',rare:'trang bị hiếm trở lên',epic:'trang bị Sử Thi'}[c.pool]||'vật phẩm ngẫu nhiên'));if(c.curse)out.push('⚠ Dính 1 Vật Nguyền vào túi');return out.join(' · ')||'Không nhận, không mất gì.';}
const FRIENDLY_NPCS=[
 {id:0,hero:'guard',name:'Thạch Sanh',speech:'Đường qua rừng nhiều thú dữ. Cầm lấy thế gươm ta học được, giữ sức giúp dân làng.',gift:'sword_manual',fallback:{gold:12}},
 {id:1,hero:'fire',name:'An Dương Vương',speech:'Giữ mình mới giữ được làng. Ta gửi ngươi lá bùa hộ thân trước lúc lên đường.',gift:'diamond_talisman',fallback:{gold:12}},
 {id:2,hero:'talisman',name:'Tiên Dung',speech:'Thuyền buôn vừa cập bến. Có ít đồng dành cho người đi xa, xin nhận lấy.',cash:18,fallback:{hp:18}},
 {id:3,hero:'ice',name:'Yết Kiêu',speech:'Sông sâu vẫn có đường qua. Viên ngọc này sẽ giúp ngươi vững bước giữa sóng nước.',gift:'cold_pendant',fallback:{hp:20}},
 {id:4,hero:'alchemy',name:'Mỵ Châu',speech:'Chặng đường còn dài, hãy dừng chân uống chút nước để hồi sức.',heal:30,fallback:{gold:12}},
 {id:5,hero:'talisman',name:'Từ Đạo Hạnh',speech:'Ta có một lá bùa, gửi người đi trừ yêu giữ yên xóm làng.',gift:'fire_talisman',fallback:{exp:3,gold:6}}
];
function npcExtraChoice(r,npc){
 const upgrade=(cats,cost,title)=>{const it=r.items.find(i=>cats.includes(itemDef(i.id).cat)&&!i.upgraded&&!itemDef(i.id).curse);
 return it?{title,desc:'−'+cost+' đồng · Rèn '+itemDef(it.id).name+' lên +1',cost,npcUpgrade:it.uid}:null;};
 const giftPotion=(id,cost,title)=>({title,desc:'−'+cost+' đồng · Nhận '+POTIONS[id].name+' vào đai thuốc',cost,npcPotion:id});
 switch(npc.id){
 case 0:return upgrade(['sword'],8,'Nhờ Thạch Sanh mài gươm')||giftPotion('fire_pot',5,'Xin túi bột đốt yêu');
 case 1:return upgrade(['armor','talisman'],8,'Nhờ vua gia cố đồ phòng thân')||giftPotion('shield_pot',5,'Nhận bùa giữ thành');
 case 2:return giftPotion('hp_pot',5,'Mua thuốc từ thuyền buôn');
 case 3:return {title:'Nhờ chỉ đường thủy',desc:'−6 đồng · Soi trước các địa điểm còn lại trong hồi',cost:6,foresight:true};
 case 4:{const it=r.items.find(i=>itemDef(i.id).cat==='curse');return it?{title:'Nhờ Mỵ Châu gỡ vật nguyền',desc:'−6 đồng · Bỏ '+itemDef(it.id).name+' khỏi túi',cost:6,npcCleanse:it.uid}:{title:'Gửi tiền nhờ chữa thương',desc:'−10 đồng · Hồi đầy máu',cost:10,npcFullHeal:true};}
 case 5:return {title:'Đổi tiền lấy Bùa Sét',desc:'−12 đồng · Nhận '+itemDef('thunder_talisman').name+' vào túi',cost:12,kind:'item',itemId:'thunder_talisman'};
 }
}
function eventChoiceBlocked(r,c){
 if(!c)return 'Lựa chọn không còn.';
 if(c.cost&&r.gold<c.cost)return 'Không đủ đồng.';
 if(c.hp<0&&r.hp<=-c.hp)return 'Không đủ máu.';
 if(c.sacrificeRare&&!r.items.some(x=>['rare','epic','mythic'].includes(itemDef(x.id).rarity)))return 'Cần vật phẩm từ bậc Hiếm.';
 if(c.npcPotion&&(r.potions||[]).length>=3)return 'Đai thuốc đã đầy (3/3).';
 if(c.npcUpgrade&&!r.items.some(i=>i.uid===c.npcUpgrade&&!i.upgraded))return 'Món đồ không còn hoặc đã được nâng cấp.';
 if(c.npcCleanse&&!r.items.some(i=>i.uid===c.npcCleanse&&itemDef(i.id).cat==='curse'))return 'Vật nguyền không còn trong túi.';
 if(c.npcFullHeal&&r.hp>=stats().hpMax)return 'Bạn đã đầy máu.';
 if(c.foresight&&r.mapForesight)return 'Đã biết đường đi trong hồi này.';
 return '';
}
const NPC_RETURNS=[
 {speech:'Thạch Sanh nhận ra người quen. Chàng hỏi thế gươm lần trước có giúp được dân làng không.',title:'Nhờ Thạch Sanh mài gươm',cats:['sword'],fallback:{title:'Nhận một ít lương khô',hp:18,desc:'Hồi 18 máu'}},
 {speech:'An Dương Vương nhắc đến chiếc nỏ giữ thành. Người ban một dịp gia cố vật phòng thân.',title:'Gia cố đồ giữ thành',cats:['armor','talisman'],fallback:{title:'Nhận đồng đúc nỏ',gold:14,desc:'+14 đồng'}},
 {speech:'Tiên Dung đã tới bến mới, để lại lời hẹn trao đổi hàng hóa.',title:'Nhận hàng từ thuyền buôn',item:'gather_jade',fallback:{title:'Nhận tiền hàng',gold:16,desc:'+16 đồng'}},
 {speech:'Yết Kiêu gặp lại bạn ở bến nước, chỉ một lối qua ghềnh đá.',title:'Xin chỉ lối tắt',foresight:true,fallback:{title:'Nghỉ bên bến',hp:23,desc:'Hồi 23 máu'}},
 {speech:'Mỵ Châu nhận ra khách đường xa và mời nghỉ dưới mái hiên.',title:'Nhờ chữa lành vết thương',heal:35,fallback:{title:'Nhận một ít đồng',gold:12,desc:'+12 đồng'}},
 {speech:'Từ Đạo Hạnh hỏi về lá bùa đã gửi. Ông đưa thêm một phương cách giữ làng.',title:'Nhờ sửa bùa hoặc sách võ',cats:['talisman','scroll'],fallback:{title:'Nghe lời chỉ bảo',exp:3,desc:'+3 kinh nghiệm'}}
];
function npcReturnEvent(r,npc){
 const cfg=NPC_RETURNS[npc.id],choices=[],upgrade=r.items.find(i=>cfg.cats?.includes(itemDef(i.id).cat)&&!i.upgraded&&!itemDef(i.id).curse);
 if(upgrade)choices.push({title:cfg.title,desc:'Rèn '+itemDef(upgrade.id).name+' lên +1 miễn phí',npcUpgrade:upgrade.uid});
 if(cfg.item)choices.push({title:cfg.title,desc:'Nhận '+itemDef(cfg.item).name,kind:'item',itemId:cfg.item});
 if(cfg.foresight&&!r.mapForesight)choices.push({title:cfg.title,desc:'Soi trước các địa điểm trong hồi',foresight:true});
 if(cfg.heal)choices.push({title:cfg.title,desc:'Hồi '+cfg.heal+' máu',hp:cfg.heal});
 choices.push(cfg.fallback,{title:'Chào từ biệt',desc:'Rời đi'});
 return {npcId:npc.id,hero:npc.hero,art:0,title:npc.name+' · Gặp lại',desc:cfg.speech,returnVisit:true,choices};
}
function friendlyEvent(r){
 const seen=r.npcSeen??=[];
 const promises=r.npcPromises??={};const returning=FRIENDLY_NPCS.filter(p=>promises[p.id]&&!promises[p.id].done&&promises[p.id].region<r.region);if(returning.length&&Math.random()<.50)return npcReturnEvent(r,returning[Math.floor(Math.random()*returning.length)]);
 let pool=FRIENDLY_NPCS.filter(p=>!seen.includes(p.id));
 if(!pool.length)pool=FRIENDLY_NPCS;
 const preferred=pool.filter(p=>p.hero!==r.sectId&&!heroOpen(SECTS.findIndex(h=>h.id===p.hero)));
 const npc=(preferred.length?preferred:pool)[Math.floor(Math.random()*(preferred.length||pool.length))];
 const choices=[npc.gift?{title:'Nhận '+itemDef(npc.gift).name,desc:'Được tặng món đồ vào túi. Nếu không còn chỗ, có thể chọn quà khác.',kind:'item',itemId:npc.gift}:npc.cash?{title:'Nhận tiền đi đường',desc:'+'+npc.cash+' đồng',gold:npc.cash}:{title:'Nghỉ và chữa thương',desc:'Hồi '+npc.heal+' máu',hp:npc.heal},
 {title:'Xin một lời giúp đỡ khác',desc:eventDesc(npc.fallback),...npc.fallback}];
 const extra=npcExtraChoice(r,npc);if(extra)choices.push(extra);
 return {npcId:npc.id,hero:npc.hero,art:0,title:npc.name,desc:npc.speech,choices};
}
function rollEvent(){const r=current();if(r.npcFloor!==r.region||Math.random()<.55){r.npcFloor=r.region;return friendlyEvent(r);}let pool=EVENTS.filter(e=>!r.eventSeen.includes(e[0]));if(!pool.length){r.eventSeen=[];pool=EVENTS;}const [art,title,desc,choices]=pool[Math.floor(Math.random()*pool.length)];r.eventSeen.push(art);
 if(art===29)return {art,title:'Lời hẹn với Rùa Vàng',desc:'Rùa Vàng nổi lên giữa làn nước ngọc, đặt trước mặt bạn những đánh đổi định đoạt cả chuyến đi.',choices:[
 {title:'Nhận Gươm Thần Thuận Thiên',desc:'Nhận ngay Thần Binh (Lôi Đế Thần Kiếm) nhưng mất vĩnh viễn 25% máu tối đa trong chuyến.',swordPact:true},
 {title:'Hiến trang bị Hiếm đổi Bảo vật',desc:'Hiến 1 món từ bậc Hiếm trở lên trong túi để nhận 1 Bảo vật ngẫu nhiên (không chiếm ô).',sacrificeRare:true},
 {title:'Xin chỉ đường Rùa Vàng',desc:'Soi trước phần thưởng và đối thủ cụ thể của toàn bộ địa điểm tiếp theo trong tầng này.',foresight:true},
 {title:'Rời đi an toàn',desc:'Không đánh đổi gì, tĩnh tâm hồi nhẹ 8 máu và đi tiếp.',hp:8}]};return{art,title,desc,choices:[...choices,...(choices.some(([,c])=>!c.cost&&!(c.hp<0))?[]:[['Rời đi',{}]])].map(([title,c])=>({title,...c,desc:eventDesc(c)}))};}
function eventItem(pool){const filter=d=>d.cat!=='curse'&&(!pool?d.cat!=='stone':pool==='equipment'?d.cat!=='stone'&&d.cat!=='pill':pool==='epic'?d.rarity==='epic':pool==='rare'?d.rarity!=='common'&&d.cat!=='stone':d.cat===pool);let ids=ITEMS.filter(d=>!filter(d)).map(d=>d.id);return randomItem(ids,current().sectId);}
function addLog(msg,type='muted'){current().log.unshift({msg,type});current().log=current().log.slice(0,24);}
function scheduleBattle(fn,delay=720){if(state.battleTimer)clearTimeout(state.battleTimer);state.battleTimer=null;if(state.battlePaused)return;state.battleTimer=setTimeout(()=>{state.battleTimer=null;fn();},delay/Math.max(1,state.battleSpeed||1));}
// A tick is one second of simulated combat; every active item has an independent clock.
const ACTIVE={
 banh_chung:{cd:4,cost:0,heal:15,kind:'heal',label:'Ăn bánh giữ sức',once:true},
 trong_dong:{cd:5,cost:1,energy:2,haste:1,kind:'qi',label:'Trống gọi quân'},
 no_go:{cd:5,cost:2,damage:26,pierce:.40,kind:'sword',label:'Tên nỏ'}, 
 feng_sword:{cd:2,cost:0,damage:8,kind:'sword',label:'Chém gió'}, blood_blade:{cd:3,cost:1,damage:16,kind:'sword',label:'Chém hút máu',drain:0.25}, thunder_sword:{cd:3,cost:1,damage:19,kind:'lightning',label:'Lôi kiếm',stun:1}, ancient_sword:{cd:4,cost:3,damage:32,kind:'sword',label:'Trảm yêu',pierce:0.65},
 qi_pill:{cd:5,cost:0,heal:18,kind:'heal',label:'Cao gừng hồi sức',once:true}, spring_pill:{cd:5,cost:0,heal:31,kind:'heal',label:'Hồi xuân',once:true}, burst_pill:{cd:5,cost:0,kind:'fire',label:'Bạo khí',buff:3,once:true},
 fire_talisman:{cd:3,cost:2,damage:12,kind:'fire',label:'Hỏa diễm',burn:3}, thunder_talisman:{cd:4,cost:3,damage:20,kind:'lightning',label:'Thiên lôi',stun:1}, diamond_talisman:{cd:6,cost:2,shield:8,kind:'shield',label:'Kim cương hộ thể'},
 gather_jade:{cd:3,cost:0,energy:3,kind:'qi',label:'Hồi sức'}, five_orb:{cd:4,cost:0,energy:4,shield:5,kind:'qi',label:'Ngũ hành lưu chuyển'}, cold_pendant:{cd:8,cost:0,shield:3,kind:'shield',label:'Hàn ngọc hộ tâm'},
 gold_cauldron:{cd:4,cost:3,heal:22,kind:'heal',label:'Nấu thuốc'}, bronze_cauldron:{cd:4,cost:0,energy:3,heal:6,kind:'heal',label:'Vạc dưỡng mạch'},
 gather_formation:{cd:5,cost:0,energy:6,shield:14,kind:'qi',label:'Hồi sức trận'}, seven_star:{cd:4,cost:3,damage:32,pierce:.35,kind:'lightning',label:'Thất tinh trận'},
 blue_bird:{cd:3,cost:1,damage:15,kind:'beast',label:'Linh điểu mổ kích'}, fire_fox:{cd:3,cost:2,damage:17,kind:'fire',label:'Linh hồ phun hỏa',burn:2}, turtle_shell:{cd:8,cost:1,shield:5,kind:'shield',label:'Huyền quy hộ thể'},
 sword_manual:{cd:5,cost:2,damage:15,kind:'sword',label:'Thế Gươm'}, ice_manual:{cd:4,cost:2,damage:16,kind:'ice',label:'Huyền băng',stun:1}, qi_manual:{cd:3,cost:0,energy:3,kind:'qi',label:'Dẫn khí'}, secret_scroll:{cd:4,cost:1,damage:12,kind:'sword',label:'Cổ pháp tàn quyển'},
 earth_seal:{cd:5,cost:1,shield:13,energy:2,kind:'shield',label:'Hậu thổ hộ ấn'}, mountain_cauldron:{cd:5,cost:1,heal:10,shield:8,kind:'heal',label:'Trấn nhạc cố nguyên'}, earth_blade:{cd:3,cost:2,damage:28,shield:6,kind:'sword',label:'Khai sơn trọng trảm'},
 haste_bell:{cd:4,cost:1,haste:1,kind:'qi',label:'Chuông Đồng'}, shield_hammer:{cd:4,cost:2,damage:14,shieldScale:.8,kind:'sword',label:'Chấn giáp trọng kích'}, venom_gourd:{cd:3,cost:1,enemyPoison:3,kind:'poison',label:'Vạn độc xâm thực'}, cursed_mirror:{cd:1,cost:0,bloodPact:4,once:true,kind:'fire',label:'Huyết ảnh hiến tế'},
 mythic_thunder_sword:{cd:2,cost:2,damage:36,pierce:.5,stun:1,kind:'lightning',label:'Cửu thiên lôi trảm'}, mythic_blood_blade:{cd:3,cost:2,damage:30,drain:.35,burn:4,kind:'fire',label:'Phần thiên huyết trảm'}, mythic_alchemy_cauldron:{cd:3,cost:2,heal:24,enemyPoison:5,kind:'poison',label:'Hỗn độn vạn độc đỉnh'}, mythic_mountain_hammer:{cd:3,cost:2,damage:26,shield:16,shieldScale:1,kind:'sword',label:'Bất Chu sơn băng kích'}, mythic_frost_robe:{cd:4,cost:1,shield:14,stun:1,kind:'ice',label:'Hàn nguyệt băng phong'}, mythic_star_array:{cd:3,cost:2,damage:40,pierce:.45,haste:1,kind:'lightning',label:'Chu thiên tinh đấu'},
 jade_flute:{cd:3,cost:1,energy:2,haste:1,kind:'qi',label:'Ngọc tiêu dẫn linh'}, soul_lantern:{cd:3,cost:1,damage:11,enemyPoison:2,kind:'poison',label:'U minh hồn hỏa'}, iron_fan:{cd:3,cost:1,damage:13,shield:7,kind:'sword',label:'Thiết phiến hộ thân'}, spirit_boots:{cd:4,cost:0,shield:6,energy:2,kind:'qi',label:'Đạp vân bộ pháp'}, lotus_mirror:{cd:4,cost:1,heal:12,shield:10,kind:'heal',label:'Thanh liên hộ tâm'}, dragon_spear:{cd:3,cost:2,damage:31,pierce:.55,kind:'sword',label:'Thanh long phá giáp'},
 venom_gem:{cd:4,cost:0,enemyPoison:2,kind:'poison',label:'Độc châu thấm cốt'}, frost_gem:{cd:5,cost:0,shield:5,kind:'ice',label:'Hàn tinh hộ thể'},
 sect_sword_scabbard:{cd:3,cost:1,damage:20,haste:1,kind:'sword',label:'Phù Đổng thiết bổng'}, sect_fire_cauldron:{cd:3,cost:2,damage:22,burn:4,drain:.2,kind:'fire',label:'Long hỏa phần thiên'}, sect_alchemy_satchel:{cd:4,cost:0,heal:16,energy:2,kind:'heal',label:'Vân Hương hồi sinh'}, sect_guard_bastion:{cd:4,cost:1,shield:20,damage:12,shieldScale:.5,kind:'shield',label:'Tản Viên trấn sơn'}, sect_ice_hairpin:{cd:3,cost:1,damage:18,stun:1,shield:8,kind:'ice',label:'Thủy triều băng phong'}, sect_talisman_brush:{cd:3,cost:0,energy:4,damage:14,kind:'lightning',label:'Kỳ duyên dẫn lôi'}
};
const FX_NAMES={sword:'Kiếm khí',fire:'Hỏa thuật',lightning:'Lôi thuật',ice:'Băng thuật',heal:'Hồi phục',shield:'Khiên',qi:'Hồi sức',beast:'Thú thiêng',poison:'Độc khí',enemy:'Yêu kích'};
const FX_ICONS={sword:18,fire:19,lightning:21,ice:20,heal:24,shield:25,qi:26,beast:18,poison:23,enemy:18};
const gifts={
 drum:['Trống đồng','Liên kích: Mỗi 5 lần dùng trang bị, đánh thêm 12 sát thương xuyên giáp.'],
 bow:['Nỏ thần','Đại lực: Đòn trang bị đầu tiên gây gấp đôi sát thương.'],
 bamboo:['Tre trăm đốt','Mỗi món sát cạnh tăng 2 sát thương cho món tấn công, tối đa +6.'],
 shell:['Mai Rùa Vàng','Phản đòn: Mỗi lần chặn đòn, trả lại số máu đã chặn thành sát thương xuyên giáp.'],
 rice:['Bánh chưng','Mỗi ô trống cho 1 khiên đầu trận, tối đa 15.'],
 betel:['Trầu cau','Hai món giống nhau sát cạnh được giảm 1 thể lực mỗi lần dùng.'],
 lamp:['Đèn đom đóm','Mỗi lần gieo độc thêm 2 tầng. Lửa cháy thêm 2 nhịp.'],
 thorn_cloak:['Áo Gai Phản Chấn','Phản đòn: Mỗi lần bị đánh tích +1 Nộ Khí (+2 ST toàn đòn & phản 2+Nộ Khí ST xuyên giáp).'],
 ember_core:['Lõi Hỏa Tinh','Thiêu đốt: Mỗi lần gây cháy tích thêm +2 tầng lửa; giảm ngưỡng Kích nổ Hỏa Diễm xuống 4 tầng!'],
 blood_altar:['Huyết Ấn Cổ','Hiến máu: Mỗi 3s hiến 5% máu đổi +2 thể lực; mỗi 5% máu đã mất tăng +3% ST kỹ năng (tối đa +45%).'],
 bastion_bell:['Chuông Trấn Thành','Khiên chắn: Mỗi lần tạo khiên từ trang bị, lập tức dội 35% lượng khiên thành sát thương.'],
 venom_fang:['Nanh Độc Nhân Đôi','Độc: Mỗi lần thứ 3 kích hoạt kỹ năng gây độc, nhân đôi toàn bộ tầng độc trên địch (tối đa +30).'],
 wind_chain:['Chuỗi Liên Kích','Liên kích: Mỗi lần trang bị đánh trúng tăng +1 Liên Kích (+2 ST/tầng); mỗi 4 tầng giảm 1s hồi chiêu 1 món.'],
 beast_flute:['Sáo Gọi Thú Thiêng','Triệu hồi: Mỗi 4s bầy thú thiêng hợp kích gây 6 × (1 + số thú trong túi) ST xuyên giáp.'],
 titan_gauntlet:['Găng Đại Lực','Đại lực: Khi túi mang tối đa 2 món gây sát thương, tăng +55% ST và +30% xuyên giáp cho đòn đánh.'],
 thuan_thien:['Gươm Thuận Thiên','Vũ khí gây sát thương kề ít nhất hai loại trang bị khác nhau (không tính vật nguyền) được +10% sát thương, +15% xuyên giáp.'],
 village_basket:['Giỏ Nếp Làng','Thuốc/vạc hồi máu đặt cạnh vũ khí hồi thêm 5 máu mỗi lần kích hoạt.'],
 fire_brazier:['Bếp Lửa Đình','Món gây cháy kề vạc hoặc ngọc: mỗi nhịp cháy gây thêm 2 sát thương.'],
 mountain_stamp:['Ấn Núi Tản Viên','Món tạo khiên kề vũ khí được +4 khiên mỗi lần kích hoạt.'],
 lotus_pin:['Trâm Sen','Món hồi máu kề ngọc hồi thêm 5 máu mỗi lần kích hoạt.'],
 river_net:['Lưới Bến Sông','Món băng/thủy kề sách hoặc bùa giảm 1 thể lực tiêu hao, không thấp hơn 0.'],
 merchant_coin:['Đồng Tiền Bến Chợ','Sau mỗi trận thắng thực, thêm 3 đồng nếu có ngọc/đá quý kề bùa chủ động.']
};
const talents={
 sword:'Thánh Gióng · Vũ khí kề thuốc/vạc: +5 ST. Thắng trận có đồ ăn kề vũ khí tích Trưởng Thành (+2 Công, +10 Máu tối đa, tối đa 8 tầng).',
 fire:'Lạc Long Quân · Hỏa thuật kề ngọc/vạc tích +2 Long Lực. Đủ 4 Long Lực sẽ Hóa Long (+15 HP, +15 Khiên, +30% ST, đòn thường đốt lửa).',
 guard:'Sơn Tinh · Bắt đầu với 8 khiên. Giáp/khiên kề nhau: +4 khiên đầu trận & +2 phản đòn/cặp. Khi còn khiên, đòn thường cộng nửa số khiên (tối đa +16).',
 alchemy:'Mẫu Liễu Hạnh · Bùa/sách kề món đánh: hồi 6 máu; kề món hồi/khiên: thêm 10 ST xuyên giáp. Hồi máu dư hóa tối đa 15 khiên.',
 ice:'Thủy Tinh · Món Thủy/Băng kề nhau giảm 10% hồi chiêu. Tích 3 sóng nổ Đại Hồng Thủy (18 ST xuyên giáp + Đóng băng 2s làm chậm địch).',
 talisman:'Chử Đồng Tử · Ngọc/đá quý kề đồ thường: điểm hóa (+35% hiệu lực) sau trận thắng. Mỗi 8 đồng tăng +1 sát thương cho bùa (tối đa +10).'
};
const RELIC_ART={
 drum:'trong_dong',bow:'no_go',bamboo:'feng_sword',shell:'turtle_shell',rice:'banh_chung',betel:'ruby_gem',lamp:'soul_lantern',
 thorn_cloak:'wood_armor',ember_core:'ruby_gem',blood_altar:'cursed_mirror',bastion_bell:'haste_bell',venom_fang:'venom_gem',wind_chain:'jade_flute',beast_flute:'jade_flute',titan_gauntlet:'shield_hammer',
 thuan_thien:'ancient_sword',village_basket:'banh_chung',fire_brazier:'bronze_cauldron',mountain_stamp:'earth_seal',lotus_pin:'lotus_mirror',river_net:'cold_pendant',merchant_coin:'low_stone'
};
function relicArt(key){return `<img class="relic-art" src="${itemImage(RELIC_ART[key])}" alt="">`;}
function relicBook(){
 const r=current(),owned=(r.gifts||[]).filter(k=>Object.hasOwn(gifts,k));
 showModal('Bảo vật mang theo · '+owned.length,`<p class="path-note">Giữ đến hết chuyến, không chiếm ô hành trang.</p>${owned.length?'<div class="relic-collection">'+owned.map(k=>`<article>${relicArt(k)}<div><b>${esc(gifts[k][0])}</b><p>${esc(gifts[k][1])}</p></div></article>`).join('')+'</div>':'<p>Chưa có bảo vật. Tìm trong lời chúc đầu chuyến, chiến lợi phẩm hoặc chuyện dọc đường.</p>'}`,[{label:'Đóng'}]);
}
const carries=(r,key)=>Array.isArray(r.gifts)&&r.gifts.includes(key);
function offerGifts(r){
 if(r.phase!=='reward'||r.eliteRelicClaimed)return [];
 if(!r.eliteRelicDrop&&r.giftFloor===r.region)return [];
 const keys=Object.keys(gifts).filter(k=>!carries(r,k));
 const start=(r.journey*3+r.region*2+(r.eliteRelicDrop?r.completed.length*5:0))%Math.max(1,keys.length);
 return keys.slice(start).concat(keys.slice(0,start)).slice(0,3);
}
function takeGift(key){
 const r=current();if(!offerGifts(r).includes(key)||state.pending&&r.eliteRelicDrop)return;
 if(r.eliteRelicDrop){
  (r.gifts??=[]).push(key);r.eliteRelicDrop=false;r.eliteRelicClaimed=true;
  playCue('blessing');ledger('Chiến lợi phẩm Tinh Anh: Nhận Bảo vật '+gifts[key][0]+'!','good');
  save();render();toast('Nhận Bảo vật '+gifts[key][0]+'! Bạn vẫn được chọn thêm 1 trang bị.');
  return;
 }
 if(state.pending){if(state.pendingSource?.type==='reward'){state.pending=null;state.pendingSource=null;}else return;}
 (r.gifts??=[]).push(key);r.giftFloor=r.region;
 ledger('Nhận '+gifts[key][0]+' thay cho trang bị.','good');resolveReward();
}
function skipEliteRelic(){
 const r=current();if(r.phase!=='reward'||!r.eliteRelicDrop)return;
 r.eliteRelicDrop=false;r.eliteRelicClaimed=true;save();render();
}
function requireEliteRelic(r){if(r.eliteRelicDrop&&offerGifts(r).length){toast('Chọn hoặc bỏ qua bảo vật tinh anh trước, rồi nhận trang bị.');return true;}return false;}
function giftMenu(r){
 const keys=offerGifts(r);if(!keys.length)return r.eliteRelicClaimed?'<p class="path-note">Đã xử lý bảo vật tinh anh · Chọn 1 trang bị.</p>':'';
 const isElite=!!r.eliteRelicDrop;
 return '<div class="gift-board'+(isElite?' elite-relic-board':'')+'"><b>'+(isElite?'★ Chiến lợi phẩm Tinh Anh · Chọn 1 Bảo vật miễn phí!':'Hoặc lấy một bảo vật thay cho món bên trên')+'</b><small>'+(isElite?'Chọn một bảo vật trước, sau đó vẫn được lấy một trang bị.':'Giữ đến hết chuyến, không chiếm ô · Mỗi tầng chọn một lần')+'</small><div>'+keys.map(key=>'<button type="button" data-gift="'+key+'">'+relicArt(key)+'<b>'+esc(gifts[key][0])+'</b><small>'+esc(gifts[key][1])+'</small>'+'</button>').join('')+'</div>'+(isElite?'<button type="button" class="small-action relic-skip" id="skip-elite-relic">Bỏ qua bảo vật</button>':'')+'</div>';
}
function bond(id,other){
 const a=ACTIVE[id],b=itemDef(other).cat;
 if(!a)return '';
 if(a.damage&&b==='jade')return 'Ngọc dẫn lực · +8 sát thương';
 if(a.shield&&b==='armor')return 'Giáp liền lớp · +8 khiên';
 if(a.heal&&b==='cauldron')return 'Nấu thuốc · +9 máu';
 if(a.enemyPoison&&b==='pill')return 'Tẩm độc · +3 tầng độc';
 if(a.burn&&b==='scroll')return 'Mồi lửa · +3 nhịp cháy';
 if(a.damage&&b==='beast')return 'Săn cùng · xuyên thêm 25% giáp';
 const r=current();
 if(r?.sectId==='sword'&&itemDef(id).cat==='sword'&&['pill','cauldron'].includes(b))return 'Gióng ăn lớn · +5 sát thương & trưởng thành sau trận';
 if(r?.sectId==='guard'&&['armor','talisman'].includes(itemDef(id).cat)&&['armor','talisman'].includes(b))return 'Thế Tản Viên · +4 khiên đầu trận & +2 phản đòn';
 if(r?.sectId==='fire'&&a.kind==='fire'&&['jade','cauldron'].includes(b))return 'Tụ Long Lực · +2 Long Lực mỗi lần xuất chiêu';
 if(r?.sectId==='alchemy'&&['talisman','scroll'].includes(b))return a.damage?'Bùa Liễu Hạnh · kèm hồi 6 máu':'Bùa Liễu Hạnh · bắn thêm 10 ST xuyên giáp';
 if(r?.sectId==='ice'&&(a.kind==='ice'||itemDef(id).element==='water')&&(itemDef(other).element==='water'||ACTIVE[other]?.kind==='ice'))return 'Hải Triều · giảm 10% hồi chiêu';
 if(r?.sectId==='talisman'&&itemDef(id).rarity==='common'&&['jade','stone'].includes(b))return 'Điểm hóa · thắng trận nâng thành Báu vật (+35%)';
 return '';
}
// V6.2: orientation-based links, separate from crafting and orthogonal adjacency.
const DIRECTION_LINKS={
 no_go:{zone:'front',cat:'jade',attr:'damage',value:5,label:'Ngọc · +5 ST'},
 thunder_sword:{zone:'front',cat:'jade',attr:'damage',value:4,label:'Ngọc · +4 ST'},
 blood_blade:{zone:'front',cat:'pill',attr:'damage',value:3,label:'Thuốc · +3 ST'},
 ancient_sword:{zone:'front',cat:'armor',attr:'pierce',value:.10,label:'Giáp · +10% xuyên thủ'},
 diamond_talisman:{zone:'diagonal',cat:'armor',attr:'shield',value:4,label:'Giáp · +4 khiên'},
 thunder_talisman:{zone:'diagonal',cat:'scroll',attr:'damage',value:4,label:'Sách · +4 ST'},
 ice_manual:{zone:'diagonal',cat:'jade',attr:'damage',value:4,label:'Ngọc · +4 ST'},
 gold_cauldron:{zone:'cross',cat:'pill',attr:'heal',value:5,label:'Thuốc · +5 hồi máu'},
 cold_pendant:{zone:'cross',cat:'jade',attr:'shield',value:3,label:'Ngọc · +3 khiên'},
 trong_dong:{zone:'cross',cat:'scroll',attr:'energy',value:1,label:'Sách · +1 thể lực'}
};
function directionCells(it){
 const rule=DIRECTION_LINKS[it.id];if(!rule)return [];
 const sh=shapeOf(it),own=new Set(sh.map(([x,y])=>x+','+y)),out=new Map();
 const dirs=rule.zone==='front'?[[[1,0],[0,1],[-1,0],[0,-1]][((it.rot||0)%4+4)%4]]:rule.zone==='diagonal'?[[1,1],[-1,1],[1,-1],[-1,-1]]:[[2,0],[-2,0],[0,2],[0,-2]];
 for(const [x,y] of sh)for(const [dx,dy] of dirs){const a=x+dx,b=y+dy,key=a+','+b;if(own.has(key))continue;if(rule.zone!=='front'&&[[1,0],[-1,0],[0,1],[0,-1]].some(([u,v])=>own.has((a+u)+','+(b+v))))continue;out.set(key,[it.x+a,it.y+b]);}
 return [...out.values()];
}
function directionMatches(it,items){
 const rule=DIRECTION_LINKS[it.id];if(!rule||!Number.isInteger(it.x)||!Number.isInteger(it.y))return [];
 const cells=new Set(directionCells(it).map(([x,y])=>x+','+y));
 return items.filter(o=>o.uid!==it.uid&&itemDef(o.id).cat===rule.cat&&shapeOf(o).some(([x,y])=>cells.has((o.x+x)+','+(o.y+y))));
}
function directionLabel(it){
 const a=DIRECTION_LINKS[it.id];if(!a)return '';
 const z=a.zone==='front'?'Hướng '+['→','↓','←','↑'][((it.rot||0)%4+4)%4]:a.zone==='diagonal'?'Ô chéo':'Cách 1 ô';
 return z+' · '+a.label+' (1 lần)';
}
function paintDirection(grid,it,items,preview=false){
 if(!it||!DIRECTION_LINKS[it.id])return;
 const matched=directionMatches(it,items),touched=new Set(matched.flatMap(o=>shapeOf(o).map(([x,y])=>(o.x+x)+','+(o.y+y))));
 for(const target of matched)grid.querySelector(`[data-uid="${target.uid}"]`)?.classList.add(preview?'dir-preview-partner':'dir-partner');
 for(const [x,y] of directionCells(it)){const el=grid.querySelector(`[data-x="${x}"][data-y="${y}"]`);if(el&&!el.classList.contains('pocket-void'))el.classList.add(preview?'dir-preview':'dir-zone',...(touched.has(x+','+y)?[preview?'dir-preview-hit':'dir-hit']:[]));}
}
function tuneSkill(q,it,items,r){
 const near=items.filter(o=>o.uid!==it.uid&&adjacent(it,o));
 const cats=new Set(near.map(o=>itemDef(o.id).cat));
 const bonus=(attr,n,text)=>{q[attr]=(q[attr]||0)+n;q.links.push(text)};const rule=DIRECTION_LINKS[it.id];if(rule&&directionMatches(it,items).length)bonus(rule.attr,rule.attr==='pierce'?Math.min(rule.value,Math.max(0,1-(q.pierce||0))):rule.value,'Liên kết hướng: '+rule.label);
 if(q.damage&&cats.has('jade'))bonus('damage',8,'Ngọc +8 sát thương');
 if(q.shield&&cats.has('armor'))bonus('shield',8,'Giáp +8 khiên');
 if(q.heal&&cats.has('cauldron'))bonus('heal',9,'Vạc +9 máu');
 if(q.enemyPoison&&cats.has('pill'))bonus('enemyPoison',3,'Thuốc +3 độc');
 if(q.burn&&cats.has('scroll'))bonus('burn',3,'Sách +3 nhịp lửa');
 if(q.damage&&cats.has('beast'))bonus('pierce',Math.min(.25,1-(q.pierce||0)),'Thú +25% xuyên giáp (tối đa 100%)');
 if(r.sectId==='talisman'&&itemDef(it.id).cat==='talisman'&&q.damage){const n=Math.min(10,Math.floor(r.gold/8));bonus('damage',n,'Chợ ven sông +'+n)}
 if(r.sectId==='sword'&&itemDef(it.id).cat==='sword'&&q.damage&&near.some(o=>['pill','cauldron'].includes(itemDef(o.id).cat))){bonus('damage',5,'Gióng ăn lớn +5 ST');}
 if(r.sectId==='ice'&&(q.kind==='ice'||itemDef(it.id).element==='water')&&near.some(o=>itemDef(o.id).element==='water'||ACTIVE[o.id]?.kind==='ice')){q.cd=Math.max(1,Math.round(q.cd*.9*10)/10);q.links.push('Hải Triều -10% hồi chiêu');}
 if(r.sectId==='alchemy'&&near.some(o=>['talisman','scroll'].includes(itemDef(o.id).cat))){if(q.damage){q.liefHeal=(q.liefHeal||0)+6;q.links.push('Liễu Hạnh: kèm hồi 6 HP');}else if(q.heal||q.shield){q.liefZap=(q.liefZap||0)+10;q.links.push('Liễu Hạnh: bắn 10 ST xuyên giáp');}}
 if(it.blessed){if(q.damage)q.damage=Math.round(q.damage*1.35);if(q.heal)q.heal=Math.round(q.heal*1.35);if(q.shield)q.shield=Math.round(q.shield*1.35);q.links.push('Báu vật điểm hóa +35%');}
 if(near.some(o=>o.id==='curse_da_am')){q.cd=Math.round((q.cd+1)*10)/10;q.links.push('Đá Ám +1s hồi chiêu');}
 if(it.enchant&&ENCHANTS[it.enchant]){
  if(it.enchant==='fire'){q.burn=(q.burn||0)+2;q.links.push('🔥 Ấn Hỏa +2 lửa');}
  else if(it.enchant==='poison'){q.enemyPoison=(q.enemyPoison||0)+2;q.links.push('☠ Ấn Độc +2 độc');}
  else if(it.enchant==='drain'){if(q.damage){q.drain=Math.min(.9,(q.drain||0)+.2);q.links.push('🩸 Ấn Huyết +20% hút máu');}else{q.heal=(q.heal||0)+5;q.links.push('🩸 Ấn Huyết +5 hồi máu');}}
  else if(it.enchant==='pierce'){if(q.damage){q.pierce=Math.min(1,(q.pierce||0)+.3);q.links.push('⚔ Ấn Phá Giáp +30% xuyên thủ');}else{q.shield=(q.shield||0)+5;q.links.push('⚔ Ấn Phá Giáp +5 khiên');}}
 }
 if(it.upgraded){let boosted=false;if(q.damage){q.damage+=Math.max(3,Math.round(q.damage*.25));boosted=true;}if(q.shield){q.shield+=Math.max(3,Math.round(q.shield*.25));boosted=true;}if(q.heal){q.heal+=Math.max(4,Math.round(q.heal*.25));boosted=true;}if(!boosted){if(!q.once&&q.cd>1)q.cd=Math.max(1,Math.round((q.cd-1)*10)/10);else if(q.energy)q.energy+=1;else if(q.burn)q.burn+=2;else if(q.enemyPoison)q.enemyPoison+=2;}q.links.push('Rèn +1');}
 const beastCount=items.filter(o=>itemDef(o.id).cat==='beast').length;
 if(itemDef(it.id).cat==='beast'&&beastCount>=2){const bn=Math.min(16,(beastCount-1)*4);if(q.damage)bonus('damage',bn,'Bầy thú thiêng +'+bn+' ST');if(q.shield)bonus('shield',Math.min(12,(beastCount-1)*3),'Bầy thú thiêng +'+Math.min(12,(beastCount-1)*3)+' khiên');}
 const dmgCount=items.filter(o=>ACTIVE[o.id]?.damage&&itemDef(o.id).cat!=='beast').length;
 if(carries(r,'titan_gauntlet')&&dmgCount<=2&&q.damage){q.damage=Math.round(q.damage*1.55);q.pierce=Math.min(1,(q.pierce||0)+.3);q.links.push('Đại lực +55% ST & +30% xuyên giáp');}
 if(carries(r,'bamboo')&&q.damage&&near.length){const n=Math.min(6,near.length*2);bonus('damage',n,'Tre +'+n)}
 if(carries(r,'betel')&&q.cost&&near.some(o=>o.id===it.id))bonus('cost',-1,'Trầu cau −1 thể lực');
 if(carries(r,'lamp')){if(q.burn)bonus('burn',2,'Đèn +2 nhịp');if(q.enemyPoison)bonus('enemyPoison',2,'Đèn +2 độc')}
 const ownCat=itemDef(it.id).cat,water=o=>itemDef(o.id).element==='water'||ACTIVE[o.id]?.kind==='ice';
 if(carries(r,'thuan_thien')&&ownCat==='sword'&&q.damage&&[...cats].filter(k=>k!=='curse').length>=2){q.damage=Math.round(q.damage*1.10);q.pierce=Math.min(1,(q.pierce||0)+.15);q.links.push('Thuận Thiên +10% ST, +15% xuyên giáp');}
 if(carries(r,'village_basket')&&['pill','cauldron'].includes(ownCat)&&q.heal&&cats.has('sword'))bonus('heal',5,'Giỏ Nếp Làng +5 máu');
 if(carries(r,'fire_brazier')&&q.burn&&(cats.has('jade')||cats.has('cauldron'))){q.burnDamage=(q.burnDamage||4)+2;q.links.push('Bếp Lửa Đình +2 ST cháy');}
 if(carries(r,'mountain_stamp')&&q.shield&&cats.has('sword'))bonus('shield',4,'Ấn Núi +4 khiên');
 if(carries(r,'lotus_pin')&&q.heal&&cats.has('jade'))bonus('heal',5,'Trâm Sen +5 máu');
 if(carries(r,'river_net')&&water(it)&&q.cost&&(cats.has('scroll')||cats.has('talisman')))bonus('cost',-1,'Lưới Bến Sông −1 thể lực');
 return q;
}
function tactics(r){
 const notes=new Set();
 for(const a of r.items)for(const b of r.items){
  if(a===b||!adjacent(a,b))continue;const note=bond(a.id,b.id);if(note)notes.add(itemDef(a.id).name+' + '+itemDef(b.id).name+' · '+note);
 }
 return `<div class="build-toolbar"><button type="button" class="small-action" data-relic-book>Bảo vật (${(r.gifts||[]).length})</button></div>`+(notes.size?'<div class="tactic"><b>Hiệu ứng đang hoạt động</b>'+[...notes].map(x=>'<small>✓ '+esc(x)+'</small>').join('')+'</div>':'');
}
function hazard(e){
 if(e.items||e.human||e.boss)return '';
 return {snake:'Mỗi 5 nhịp, bạn mất 2 thể lực nếu không có ngọc kề vũ khí.',wolf:'Mỗi 6 nhịp, địch đánh thêm 6 sát thương xuyên giáp nếu bạn không có khiên.',golem:'Mỗi 5 nhịp, địch hồi 8 máu nếu không bị cháy hoặc trúng độc.',bug:'Mỗi 5 nhịp, địch hồi 8 máu nếu không bị cháy hoặc trúng độc.'}[e.art]||'';
}
function guardPairCount(r){
 if(r.sectId!=='guard')return 0;
 let pairs=0;
 const gs=r.items.filter(i=>['armor','talisman'].includes(itemDef(i.id).cat));
 for(let i=0;i<gs.length;i++)for(let j=i+1;j<gs.length;j++)if(adjacent(gs[i],gs[j]))pairs++;
 return pairs;
}
function openingShield(r){
 const empty=capacity(r)-r.items.reduce((n,i)=>n+shapeOf(i).length,0);
 return Math.min(45,6*metaLv('wall')+(carries(r,'rice')?Math.min(15,Math.max(0,empty)):0)+guardPairCount(r)*4+(r.sectId==='guard'?8:0));
}

function linkedSkill(it,items=current().items,ownerOverride=null,statsOverride=null){
 const d=itemDef(it.id),base=ACTIVE[it.id];if(!base)return null;
 let q={...base,links:[]};
 const r=current(),owner=ownerOverride||(items===r?.items?r:(items===r?.enemy?.items?r.enemy:r?.rivals?.find(a=>a.items===items)));
 if(owner===r&&CRAFTED_IDS.has(it.id)&&metaLv('forge_master')>0){const fm=1+metaLv('forge_master')*.12;if(q.damage)q.damage=Math.round(q.damage*fm);if(q.heal)q.heal=Math.round(q.heal*fm);if(q.shield)q.shield=Math.round(q.shield*fm);q.links.push('Thợ rèn +'+metaLv('forge_master')*12+'%');}
 const sid=owner?sectFor(owner.sectId||owner.sect||owner.kind).id:null,rank=owner===r?(r.rank||0):0;
 const ownerStats=statsOverride||(owner?buildStats(items,owner===r?state.meta.atkBonus:0,owner===r?state.meta.hpBonus:0,sid,rank):null);
 if(q.damage&&ownerStats?.burst){q.damage=Math.round(q.damage*(1+ownerStats.burst/100));q.links.push(`Kích phát hành trang +${ownerStats.burst}%`);}
 if(q.heal&&ownerStats?.heal){q.heal+=ownerStats.heal;q.links.push(`Dưỡng dược hành trang +${ownerStats.heal}`);}
 if(sid==='sword'&&q.kind==='sword'&&q.damage){q.damage=Math.round(q.damage*1.15);q.links.push('Phù Đổng +15%');}
 if(sid==='fire'&&q.kind==='fire'){if(q.damage)q.damage=Math.round(q.damage*1.25);if(q.burn)q.burn++;}
 if(sid==='alchemy'&&q.heal)q.heal=Math.round(q.heal*1.3);
 if(sid==='guard'&&q.shield)q.shield=Math.round(q.shield*1.25);
 if(sid==='ice'&&q.kind==='ice'&&q.damage)q.damage=Math.round(q.damage*1.3);
 if(sid==='talisman'&&d.cat==='talisman')q.cost=Math.max(0,q.cost-1);
 if(rank&&q.damage)q.damage+=rank;
 return owner===r&&it!==state.pending?tuneSkill(pocketSkill(q,it,r),it,items,r):owner?.ghost?tuneSkill(q,it,items,owner):q;
}
function skillDescription(it){if(reserveItems().includes(it))return 'Chưa kích hoạt trong kho dự trữ.';const q=it===state.pending?linkedSkill(it,[],current()):linkedSkill(it);if(!q)return 'Bị động · luôn có hiệu lực khi nằm trong túi.';return `${directionLabel(it)?directionLabel(it)+' · ':''}${q.label} · ${q.once?'1 lần/trận':q.cd+' giây/lần'}${q.cost?' · '+q.cost+' thể lực':''}${q.damage?' · '+q.damage+' sát thương kỹ năng':''}${q.heal?' · hồi '+q.heal:''}${q.shield?' · khiên '+q.shield:''}${q.energy?' · hồi '+q.energy+' thể lực':''}${q.burn?' · thiêu đốt '+q.burn+' giây ('+(q.burnDamage||4)+' ST/giây)':''}${q.stun?' · ngắt đòn '+q.stun+' giây (tối đa mỗi 3 giây trên cùng mục tiêu)':''}${q.buff?' · cường công '+q.buff+' giây':''}${q.links.length?' · '+q.links.join(' / '):''}`;}
function skillOrder(a,b,items){const type=Number(!!ACTIVE[a.id]?.damage)-Number(!!ACTIVE[b.id]?.damage);if(type)return type;const x=items.find(i=>i.uid===a.uid),y=items.find(i=>i.uid===b.uid);return (x?.y||0)-(y?.y||0)||(x?.x||0)-(y?.x||0)||String(a.uid).localeCompare(String(b.uid));}
function initCombat(r){
 r.battleDamageToHero=0;r.battleDamageToEnemy=0;r.battleCrit=false;r.battleShake=false;r.heroFx=null;r.enemyFx=null;
 const s=stats(),bonusQi=metaLv('first_qi')*2,eMax=12+bonusQi,initEnemyShield=r.floorMod==='iron_bastion'?14+Math.max(0,r.region-2)*6:0;r.hp=Math.min(s.hpMax,r.hp);r.combat={version:1,t:0,energy:Math.min(eMax,3+Math.floor(s.qi/3)+bonusQi),energyMax:eMax,shield:openingShield(r),enemyShield:initEnemyShield,burn:0,poison:0,enemyPoison:0,stun:0,enemyStun:0,buff:0,bossPhase:1,last:[],skills:r.items.filter(i=>ACTIVE[i.id]).map(i=>({uid:i.uid,id:i.id,next:1+Math.floor(ACTIVE[i.id].cd/2),used:false,waiting:false})),nextEnemy:2,totals:{damage:0,healing:0,blocked:0,casts:0,taken:0,starvedTicks:0,basicDamage:0},byItem:{}};if(r.enemy.items){r.combat.rivalEnergy=Math.min(12,3+Math.floor((r.enemy.qi||0)/3));r.combat.rivalBurn=0;r.combat.rivalBuff=0;r.combat.rivalSkills=r.enemy.items.filter(i=>ACTIVE[i.id]).map(i=>({uid:i.uid,id:i.id,next:1+Math.floor(ACTIVE[i.id].cd/2),used:false}));}if(r.enemy.tactic==='than_giu_cua'){const best=r.items.filter(i=>ACTIVE[i.id]?.damage).sort((a,b)=>(ACTIVE[b.id].damage||0)-(ACTIVE[a.id].damage||0))[0];if(best){const bd=ACTIVE[best.id];r.combat.copiedSkill={id:best.id,name:itemDef(best.id).name,dmg:Math.max(r.enemy.atk,Math.round((bd.damage||12)*.75)),kind:bd.kind||'enemy',burn:bd.burn||0,stun:bd.stun||0};addLog('Thần Giữ Cửa sao chép '+r.combat.copiedSkill.name+' của bạn!','bad');}}if(r.enemy.tactic==='thuong_luong'){addLog('Thuồng Luồng dâng sóng ngầm: trang bị ở hàng dưới cùng bị chậm +30% hồi chiêu!','bad');}r.round=0;r.battleStarted=true;r.lastFused=[];addLog('Trang bị nhập trận.'+(bonusQi?' Tiên Thủ +'+bonusQi+' thể lực.':'')+(initEnemyShield?' Thiên Uy địch +'+initEnemyShield+' thuẫn!':''),'good');}
function startAutoBattle(){if(state.battleTimer)clearTimeout(state.battleTimer);state.battleTimer=null;state.battlePaused=false;const r=current();if(!r||r.phase!=='battle'||!r.enemy)return;if(!r.combat||r.combat.version!==1||!r.battleStarted)initCombat(r);r.combat.totals=Object.assign({damage:0,healing:0,blocked:0,casts:0,taken:0},r.combat.totals||{});if(r.enemy.hp<=0||r.hp<=0){finishBattle(r.hp>0&&r.enemy.hp<=0);return;}r.combat.heroStun??=0;r.combat.burnOwner??=null;r.combat.fired??=[];r.combat.enemyActions??=Math.floor(r.combat.t/2);r.battleAction='idle';r.battleText='Thể lực lưu chuyển, trang bị vào trận…';render();save();scheduleBattle(combatTick,1000);}
function applyInterrupt(c,target,duration){const key=target==='hero'?'heroStun':'enemyStun',lock=key+'Until';if(!duration||c.t<(c[lock]||0))return false;c[key]=Math.max(c[key]||0,duration);c[lock]=c.t+3;return true;}
function combatTick(){const r=current();if(!r||r.phase!=='battle')return;const c=r.combat,e=r.enemy,s=stats();if(r.hp<=0||e.hp<=0){finishBattle(r.hp>0&&e.hp<=0);return;}c.feedback={block:0,enemyBlock:0,heal:0};c.t++;r.round=c.t;c.last=[];c.fired=[];c.rivalFired=[];const heroDisabled=(c.heroStun||0)>0;if(heroDisabled)c.heroStun--;r.battleDamageToEnemy=0;r.battleDamageToHero=0;r.battleCrit=false;r.battleShake=false;r.battleAction='idle';r.heroFx=null;r.enemyFx=null;let fx='qi';
 const emit=(name,kind,value=0)=>{c.last.push({name,kind,value});fx=kind;if(value<0)r.enemyFx=kind;else if(value>0&&!['heal','shield','qi'].includes(kind))r.heroFx=kind;};
 const harm=(raw,name,kind,pierce=0,critChance=0)=>{if(e.hp<=0)return 0;const fireWeak=(e.tactic==='moc_tinh'&&kind==='fire')?1.5:1;let d=Math.max(1,Math.round(raw*fireWeak*(e.tactic==='chan_tinh'&&c.exposedUntil>=c.t?1.2:1)-e.def*(1-pierce)));const crit=Math.random()<critChance;if(crit){d=Math.round(d*1.65);r.battleCrit=true;r.battleShake=true;}const block=Math.min(c.enemyShield,d);c.enemyShield-=block;c.feedback.enemyBlock+=block;if(block&&!c.enemyShield)c.feedback.enemyBreak=true;d=Math.min(e.hp,d-block);e.hp-=d;r.battleDamageToEnemy+=d;c.totals.damage+=d;emit(name+(crit?' · Chí mạng':''),kind,d);addLog(`${name}${crit?' (chí mạng)':''}: ${d} sát thương${block?' · đối thủ chặn '+block:''}.`,'good');return d;};
 const extra=(n,name,kind)=>{if(e.hp<=0)return;const amount=harm(n,name,kind,1);const row=c.bonusLog??={};row[name]=(row[name]||0)+amount;};
 const heal=(amount,name)=>{let adj=r.floorMod==='blood_curse'?Math.max(1,Math.round(amount*.75)):amount;if(e.tactic==='quy_doi'&&adj>0&&e.hp>0){const stolen=Math.max(1,Math.floor(adj*.5));adj=Math.max(0,adj-stolen);const eh=Math.min(e.maxHp-e.hp,stolen);e.hp+=eh;addLog('Quỷ Đói cướp '+stolen+' hồi máu'+(eh?' (địch hồi +'+eh+' HP)':'')+'!','bad');}const h=Math.max(0,Math.min(s.hpMax-r.hp,adj));if(r.sectId==='alchemy'&&adj>h){const gain=Math.min(15,adj-h,45-c.shield);if(gain>0){c.shield+=gain;emit('Lộc Mẫu','shield',gain);addLog('Lộc Mẫu +'+gain+' khiên','good')}}
 r.hp+=h;c.feedback.heal+=h;c.totals.healing+=h;emit(name,'heal',h);if(h)addLog(`${name}: hồi ${h} máu${r.floorMod==='blood_curse'?' (áp chế -25%)':''}.`,'good');return h;};
 const hit=(raw,name,kind='enemy',pierce=0,critChance=0)=>{const modRaw=r.floorMod==='frenzy'?raw*1.15:raw,modCrit=critChance+(r.floorMod==='frenzy'?.10:0);let d=Math.max(1,Math.round(modRaw-s.def*(1-pierce)));if(modCrit&&Math.random()<modCrit){d=Math.round(d*1.65);name+=' · Chí mạng';c.feedback.enemyCrit=true;}const block=Math.min(c.shield,d);c.shield-=block;c.feedback.block+=block;if(block&&!c.shield)c.feedback.heroBreak=true;c.totals.blocked+=block;if(block&&carries(r,'shell')&&e.hp>0)extra(block,'Mai Rùa Vàng','shield');const gp=guardPairCount(r);if(block&&gp>0&&e.hp>0)extra(gp*2,'Thế Tản Viên phản công','shield');if((d>0||block>0)&&carries(r,'thorn_cloak')&&e.hp>0){c.rage=(c.rage||0)+1;extra(2+c.rage,'Áo Gai Phản Chấn','sword');}d=Math.min(r.hp,d-block);r.hp-=d;c.totals.taken=(c.totals.taken||0)+d;r.battleDamageToHero+=d;emit(name,kind,-d);addLog(`${name}: ${d} sát thương${block?' · khiên chặn '+block:''}.`,'bad');if(r.floorMod==='qi_drain'&&d>0&&Math.random()<.35&&c.energy>0){c.energy--;addLog('Đất thiêng hút sức: mất 1 thể lực.','bad');}if(r.hp<=0&&metaLv('immortal')>0&&!r.reviveUsed){r.reviveUsed=true;const rev=Math.max(1,Math.ceil(s.hpMax*.30));r.hp=rev;c.shield=Math.min(45,c.shield+10);emit('Thoát hiểm','heal',rev);addLog('Thoát hiểm kích hoạt! Chặn đòn chí tử, hồi '+rev+' HP và +10 khiên!','good');}};
 if(hazard(e)){
 if(e.art==='snake'&&c.t%5===0&&!r.items.some(a=>itemDef(a.id).cat==='sword'&&r.items.some(b=>itemDef(b.id).cat==='jade'&&adjacent(a,b)))){c.energy=Math.max(0,c.energy-2);addLog('Nọc rắn rút thể lực','bad')}
 if(e.art==='wolf'&&c.t%6===0&&!c.shield)hit(6,'Vồ mồi','enemy',1);
 if(['bug','golem'].includes(e.art)&&c.t%5===0&&!c.burn&&!c.enemyPoison&&e.hp<e.maxHp){const gain=Math.min(8,e.maxHp-e.hp);e.hp+=gain;addLog('Địch hồi '+gain+' máu','bad')}
 }
 if(e.tactic==='moc_tinh'&&c.t%3===0&&e.hp>0&&e.hp<e.maxHp){const baseReg=Math.max(3,Math.round(e.maxHp*(c.bossPhase===2?.055:.045)));const reg=c.burn>0?Math.max(1,Math.round(baseReg*(c.bossPhase===2?.15:.25))):c.enemyPoison>0?Math.max(1,Math.round(baseReg*.6)):baseReg;const actual=Math.min(e.maxHp-e.hp,reg);e.hp+=actual;addLog('Mộc Tinh tái sinh +'+actual+' máu'+(c.burn>0?' (bị lửa áp chế!)':c.enemyPoison>0?' (độc giảm hồi 40%)':'')+'.','bad');}
 c.energy=Math.min(c.energyMax,c.energy+1+Math.floor(s.qi/12)+(c.t%3===0?filledCount(r,2):0));if(carries(r,'blood_altar')&&c.t%3===0&&r.hp>5){const sac=Math.max(1,Math.floor(r.hp*.05));r.hp=Math.max(1,r.hp-sac);c.totals.taken=(c.totals.taken||0)+sac;c.energy=Math.min(c.energyMax,c.energy+2);addLog('Huyết Ấn Cổ: hiến '+sac+' máu đổi +2 thể lực!','good');}if(carries(r,'beast_flute')&&c.t%4===0&&e.hp>0){const bc=r.items.filter(i=>itemDef(i.id).cat==='beast').length;extra(6*(1+bc),'Sáo Gọi Thú Thiêng','beast');}if(c.burn>0){const dealt=harm(c.burnDamage||4,'Hỏa độc','fire',1);if(c.burnOwner&&c.byItem[c.burnOwner])c.byItem[c.burnOwner].damage+=dealt;c.burn--;}if(e.hp>0&&(c.enemyPoison||0)>0){const pd=harm(c.enemyPoison,'Vạn độc ăn mòn','poison',1);if(c.poisonOwner&&c.byItem[c.poisonOwner])c.byItem[c.poisonOwner].damage+=pd;c.enemyPoison=Math.max(0,c.enemyPoison-1);}if(e.hp>0&&c.poison>0){hit(4,'Độc khí ăn mòn','poison',1);c.poison--;}if(e.hp>0&&c.rivalBurn>0){hit(4,'Hỏa độc của đối thủ','fire',1);c.rivalBurn--;}
 if(r.hp<=0){save();renderActivity();renderStats();scheduleBattle(()=>finishBattle(false),850);return;}
 if(!heroDisabled&&e.hp>0&&c.t%2===1){const boost=(r.sectId==='sword'?Math.min(12,3*Math.floor((c.swings||0)/3)):r.sectId==='guard'?Math.min(16,Math.floor(c.shield/2)):0)+(c.rage||0)*2;
 c.swings=(c.swings||0)+1;
 const dmgCount=r.items.filter(o=>ACTIVE[o.id]?.damage&&itemDef(o.id).cat!=='beast').length;
 const titanMult=(carries(r,'titan_gauntlet')&&dmgCount<=2)?1.55:1,titanPierce=(carries(r,'titan_gauntlet')&&dmgCount<=2)?.3:0;
 const bd=harm(Math.round((boost+Math.max(5,Math.round(s.atk*.68))+(c.buff>0?4:0))*titanMult),c.dragonForm?'Long Vương Trảo':(sectFor(r.sectId).basicName||'Đòn đánh cơ bản'),c.dragonForm?'fire':'sword',titanPierce,s.crit);c.totals.basicDamage=(c.totals.basicDamage||0)+bd;
 if(c.dragonForm&&e.hp>0){c.burn=Math.max(c.burn||0,2);c.burnStacks=(c.burnStacks||0)+2;}}
 // Support items resolve first, then attacks. Each item has its own energy and cooldown.
 const skills=c.skills.slice().sort((a,b)=>skillOrder(a,b,r.items));
 const energyDemandRate=skills.reduce((sum,k)=>{if(k.used)return sum;const it=r.items.find(x=>x.uid===k.uid),q=it?linkedSkill(it,r.items,r,s):null;return sum+(q?(q.cost||0)/(q.cd||1):0);},0);const hasEnergyConsumers=energyDemandRate>(1+filledCount(r,2)/3+Math.floor(s.qi/12))*.85;
 for(const k of skills){if(heroDisabled||e.hp<=0||r.hp<=0)break;if(k.used)continue;if((k.disabledUntil||0)>c.t){k.hold='Bị mê hoặc '+(k.disabledUntil-c.t)+'s';continue;}if(c.t<k.next)continue;const it=r.items.find(x=>x.uid===k.uid);if(!it)continue;const q=linkedSkill(it,r.items,r,s);if(!q)continue;k.waiting=false;k.hold='';if(q.heal&&q.once&&r.hp>s.hpMax*.72){k.hold='Chờ mất máu';continue;}if(!skillUseful(q,r.hp,s.hpMax,c.energy,c.energyMax,c.shield,hasEnergyConsumers)){k.hold='Chờ cần dùng';continue;}const report=c.byItem[k.uid]||(c.byItem[k.uid]={id:k.id,casts:0,damage:0,heal:0,shield:0,energy:0,haste:0,starved:0});if(c.energy<q.cost){k.waiting=true;report.starved=(report.starved||0)+1;c.totals.starvedTicks=(c.totals.starvedTicks||0)+1;continue;}k.waiting=false;c.energy-=q.cost;let del=pocketDelay(k,q);if(e.tactic==='thuong_luong'){const maxRow=surgeRow(c,bagH());if(shapeOf(it).some(([,dy])=>it.y+dy===maxRow))del=Math.ceil(del*(c.bossPhase===2?1.45:1.3));}k.next=c.t+del;k.used=!!q.once;c.fired.push(k.uid);c.totals.casts++;report.casts++;
  if(q.energy){const gain=Math.min(q.energy,c.energyMax-c.energy);c.energy+=gain;report.energy=(report.energy||0)+gain;emit(q.label,'qi',gain);if(gain)addLog(`${q.label}: +${gain} thể lực.`,'good');}
  if(q.bloodPact){const sac=Math.min(r.hp-1,Math.ceil(s.hpMax*.10));if(sac>0){r.hp-=sac;c.totals.taken=(c.totals.taken||0)+sac;c.bloodBonus=(c.bloodBonus||0)+8;}const gain=Math.min(q.bloodPact,c.energyMax-c.energy);c.energy+=gain;report.energy=(report.energy||0)+gain;emit(q.label,'fire',gain);addLog(`${q.label}: hiến ${sac} HP, +${gain} thể lực & +8 ST kỹ năng suốt trận!`,'good');}
  if(q.haste){let boosted=0;for(const other of c.skills){if(other.uid===k.uid||other.used)continue;const oit=r.items.find(x=>x.uid===other.uid);if(oit&&adjacent(it,oit)){other.next=Math.max(c.t,other.next-q.haste);boosted++;}}report.haste=(report.haste||0)+boosted;emit(q.label,'qi',boosted);if(boosted)addLog(`${q.label}: thúc tốc ${boosted} trang bị cạnh bên (-${q.haste}s hồi chiêu).`,'good');}
  if(q.enemyPoison){c.enemyPoison=(c.enemyPoison||0)+q.enemyPoison;c.poisonCasts=(c.poisonCasts||0)+1;c.poisonOwner=k.uid;if(carries(r,'venom_fang')&&c.poisonCasts%3===0){const dbl=Math.min(30,c.enemyPoison);c.enemyPoison+=dbl;addLog('Nanh Độc Nhân Đôi: +'+dbl+' tầng độc (tổng '+c.enemyPoison+')!','good');}if(c.enemyPoison>=8&&['venom_gourd','mythic_alchemy_cauldron'].includes(it.id)&&e.hp>0){extra(c.enemyPoison,'Độc phát tức thì','poison');}emit(q.label,'poison',q.enemyPoison);addLog(`${q.label}: gieo +${q.enemyPoison} tầng độc (tổng ${c.enemyPoison}).`,'good');}
  if(q.damage){const missPct=Math.max(0,(s.hpMax-r.hp)/Math.max(1,s.hpMax));const bloodMult=carries(r,'blood_altar')?1+Math.min(.45,Math.floor(missPct/.05)*.03):1;const dragonMult=c.dragonForm?1.3:1;const rawDmg=Math.round((q.damage+(q.shieldScale?Math.round(c.shield*q.shieldScale):0)+(c.buff>0?4:0)+(c.bloodBonus||0)+(c.rage||0)*2+(carries(r,'wind_chain')?(c.combo||0)*2:0))*bloodMult*dragonMult);if(carries(r,'wind_chain')){c.combo=(c.combo||0)+1;if(c.combo%4===0){const ready=c.skills.filter(sk=>sk.uid!==k.uid&&!sk.used);if(ready.length){const pick=ready[Math.floor(Math.random()*ready.length)];pick.next=Math.max(c.t,pick.next-1);addLog('Chuỗi Liên Kích: giảm 1s hồi chiêu '+itemDef(pick.id).name,'good');}}}const hadGuardShield=e.boss&&e.aspect==='guard'&&c.bossPhase===2&&c.enemyShield>0;const arrow=carries(r,'bow')&&!c.arrowUsed;if(arrow)c.arrowUsed=true;
 const d=harm(rawDmg*(arrow?2:1),arrow?'Nỏ thần · '+q.label:q.label,q.kind,q.pierce||0,s.crit);report.damage+=d;if(q.drain)report.heal+=heal(Math.ceil(d*q.drain),'Huyết ảnh hút sinh');if(hadGuardShield&&d>0&&r.hp>0){hit(3,'Hộ thể phản chấn','enemy',1);}if(r.floorMod==='thorns'&&d>0&&r.hp>0){const th=2+Math.min(4,Math.max(0,r.region-2));hit(th,'Kinh Cức phản chấn','poison',1);}}
  if(q.heal)report.heal+=heal(q.heal,q.label);
  if(q.shield){const add=Math.min(q.shield,45-c.shield);c.shield+=add;report.shield+=add;emit(q.label,'shield',add);addLog(`${q.label}: +${add} khiên.`,'good');if(carries(r,'bastion_bell')&&add>0&&e.hp>0)extra(Math.max(2,Math.round(add*.35)),'Chuông Trấn Thành','shield');}if(q.liefHeal)report.heal+=heal(q.liefHeal,'Bùa Liễu Hạnh');if(q.liefZap&&e.hp>0)extra(q.liefZap,'Bùa Liễu Hạnh','lightning');
  if(r.sectId==='fire'&&(q.kind==='fire'||q.burn)){const nearFire=r.items.some(o=>o.uid!==it.uid&&adjacent(it,o)&&['jade','cauldron'].includes(itemDef(o.id).cat));if(!c.dragonForm){c.dragonPower=(c.dragonPower||0)+(nearFire?2:1);if(c.dragonPower>=4){c.dragonForm=true;r.battleShake=true;heal(15,'Hóa Long');c.shield=Math.min(45,c.shield+15);emit('HÓA LONG VƯƠNG','fire',15);addLog('Lạc Long Quân HÓA LONG! +15 HP, +15 khiên, +30% ST kỹ năng suốt trận!','good');}}if(c.burn)extra(9,'Rồng thức','fire');}
  if(r.sectId==='ice'&&(q.kind==='ice'||itemDef(it.id).element==='water')){c.waves=((c.waves||0)+1)%3;if(!c.waves){const freeze=2;extra(18,'Đại Hồng Thủy','ice');c.enemyFreeze=Math.min(3,Math.max(c.enemyFreeze||0,freeze));addLog('Thủy Tinh Đóng Băng địch '+freeze+' giây (chậm hồi chiêu)!','good');}}
  if(carries(r,'drum')&&c.totals.casts%5===0)extra(12,'Trống đồng','sword');
  if(q.burn){if(q.burn>=c.burn){c.burn=q.burn;c.burnDamage=q.burnDamage||4;c.burnOwner=k.uid;}c.burnStacks=(c.burnStacks||0)+q.burn+(carries(r,'ember_core')?2:0);const detNeed=carries(r,'ember_core')?4:6;if(c.burnStacks>=detNeed&&e.hp>0){const boom=c.burnStacks*4;c.burnStacks=0;r.battleShake=true;extra(boom,'Kích nổ Hỏa Diễm','fire');}}if(q.stun)applyInterrupt(c,'enemy',q.stun);if(q.buff){c.buff=q.buff;emit(q.label,'fire');addLog(`${q.label}: tăng sát thương trong ${q.buff} giây.`,'good');}
 }
 if(c.buff>0)c.buff--;
 const enragePct=(r.ascension||0)>=5?.65:.5;if(e.hp>0&&e.boss&&!e.items&&c.bossPhase===1&&e.hp<=e.maxHp*enragePct){c.bossPhase=2;r.battleShake=true;const a=bossAspect({aspect:e.aspect});c.enemyShield=a.shield;c.nextEnemy=Math.min(c.nextEnemy,c.t+1);emit("Yêu vương · "+a.label,e.aspect==="lightning"?"lightning":e.aspect==="guard"?"shield":"fire");addLog('TRÙM NỔI GIẬN: '+a.desc+' '+(bossPhaseDetail(e)?.detail||''),'bad');}
 if(e.items)c.rivalEnergy=Math.min(12,c.rivalEnergy+1+Math.floor((e.qi||0)/12));if((c.enemyFreeze||0)>0){c.enemyFreeze--;if(!e.items)c.nextEnemy++;else for(const rk of (c.rivalSkills||[]))if(!rk.used)rk.next++;}if(e.hp>0&&r.hp>0&&c.enemyStun>0){c.enemyStun--;if(!e.items&&c.t>=c.nextEnemy)c.nextEnemy=c.t+1;emit('Đối thủ bị ngắt chiêu','ice');addLog('Đối thủ bị ngắt chiêu trong nhịp này.','good');}else if(e.hp>0&&r.hp>0&&e.items){rivalCombatTick(r,c,e,s,hit,emit);}else if(e.hp>0&&r.hp>0&&c.t>=c.nextEnemy){c.nextEnemy=c.t+2;enemyAction:{const n=++c.enemyActions;if(e.tactic==='thuong_luong'&&c.bossPhase===2&&n%3===0)addLog('Thuồng Luồng đổi dòng: sóng chuyển sang hàng '+(surgeRow(c,bagH())===0?'đầu':'đáy')+'.','bad');if(e.tactic==='chan_tinh'&&n%tidalInterval(c)===0){if(c.shield>0){r.battleShake=true;const broken=Math.ceil(c.shield*tidalBreak(c));addLog('Địch phá '+broken+' khiên!','bad');c.shield-=broken;}hit(e.atk*1.25,'Phá khiên','enemy',.15);c.exposedUntil=c.t+2;addLog('Ngư Tinh hở sườn 2 giây: nhận thêm 20% sát thương.','good');break enemyAction;}else if(e.tactic==='ho_tinh'&&n%3===0){const pool=c.skills.filter(sk=>!sk.used&&(sk.disabledUntil||0)<=c.t);if(pool.length){const pick=c.bossPhase===2?pool.slice().sort((a,b)=>(ACTIVE[b.id]?.damage||0)-(ACTIVE[a.id]?.damage||0))[0]:pool.slice().sort((a,b)=>a.next-b.next||String(a.uid).localeCompare(String(b.uid)))[0];pick.disabledUntil=c.t+2;addLog('Hồ Tinh Mê Hoặc: vô hiệu hóa '+itemDef(pick.id).name+' trong 2 giây!','bad');}hit(e.atk,'Hồ Tinh Mê Hoặc','fire');break enemyAction;}else if(e.tactic==='than_giu_cua'&&n%3===0&&c.copiedSkill){const cs=c.copiedSkill;hit(cs.dmg,'Kính Chiếu Yêu · '+cs.name,cs.kind);if(cs.burn)c.rivalBurn=Math.max(c.rivalBurn||0,Math.min(2,cs.burn));if(cs.stun)applyInterrupt(c,'hero',1);break enemyAction;}else if(e.boss&&r.region>=3&&n%4===0){const ready=c.skills.filter(k=>!k.used);if(ready.length){const pick=ready[Math.floor(Math.random()*ready.length)];pick.next=Math.max(pick.next,c.t)+2;addLog(e.name+' thi triển Phong Ấn: '+itemDef(pick.id).name+' chậm 2 giây!','bad');}}if(e.boss&&c.bossPhase===2&&n%2===0){if(e.aspect==='guard'){hit(e.atk*.95,'Hộ thể chấn kích','enemy');c.enemyShield=Math.min(38,c.enemyShield+5);}else if(e.aspect==='lightning'){hit(e.atk,'Lôi nha xuyên thủ','lightning',.22);applyInterrupt(c,'hero',1);}else if(e.aspect==='shatter'){const broken=Math.ceil(c.shield*.6);if(broken>0){c.shield-=broken;addLog('Phá giáp trọng trảm: đập tan '+broken+' khiên!','bad');}hit(e.atk*1.15,'Phá giáp trọng trảm','fire',.15);}else if(e.aspect==='drain'){const stolen=Math.min(2,c.energy);c.energy-=stolen;const recover=Math.min(e.maxHp-e.hp,Math.round(e.maxHp*.04));e.hp+=recover;hit(e.atk*.95,'Thôn linh hấp huyết','poison',.1);if(stolen||recover)addLog(`Thôn linh hấp huyết: hút ${stolen} thể lực, địch hồi ${recover} HP!`,'bad');}else{hit(e.atk*1.1,'Huyết hỏa cuồng kích','fire');c.poison=Math.max(c.poison,2);}}else if(e.human&&n%3===0){if(e.style==='sword'){hit(e.atk*1.35,'Kiếm khí trảm phong','sword',.18);}else if(e.style==='fire'){hit(e.atk*1.18,'Hỏa phù bạo liệt','fire',.12);c.rivalBurn=Math.max(c.rivalBurn,2);}else if(e.style==='ice'){hit(e.atk*1.08,'Hàn băng chỉ','ice',.12);applyInterrupt(c,'hero',1);}else if(e.style==='guard'){c.enemyShield=Math.min(35,c.enemyShield+8);hit(e.atk*1.08,'Huyền giáp chấn kích','enemy');addLog('Thổ phỉ dựng hộ thể: +8 khiên.','bad');}else{hit(e.atk*1.22,'Lôi phù xuyên tâm','lightning',.35);c.energy=Math.max(0,c.energy-1);}}else if(e.art==='snake'&&n%2===0){hit(e.atk,'Thanh lân độc nha','poison');c.poison=Math.max(c.poison,3);}else if((e.art==='bug'||e.art==='golem')&&n%3===0){c.enemyShield=Math.min(35,c.enemyShield+10);hit(e.atk*1.1,'Huyền giáp trọng kích','enemy');addLog('Yêu thú dựng giáp: +10 khiên.','bad');}else if(e.art==='cultist'&&n%3===0){hit(e.atk*1.25,'Tà pháp xuyên tâm','lightning',.65);c.energy=Math.max(0,c.energy-2);}else if(e.art==='wolf'&&n%3===0){hit(e.atk*1.45,'Lang nha liên kích','enemy');}else hit(e.atk,`${e.name} phản kích`);}}
 if(heroDisabled)addLog('Bạn bị ngắt chiêu trong nhịp này.','bad');if(r.battleDamageToHero>0)r.battleAction='enemy-attack';else if(r.battleDamageToEnemy>0)r.battleAction='hero-attack';
 if(r.battleCrit||r.battleDamageToEnemy>=22||r.battleDamageToHero>=18)r.battleShake=true;
 r.battleFx=fx;paintBagFired(r);if(r.battleCrit)playCue('crit');else if(c.fired.length)playCue(r.heroFx||fx||'cast');else if(r.battleDamageToHero)playCue('hit');r.battleText=c.last.length?c.last.slice(-2).map(x=>x.name).join(' · '):'Thể lực đang tích tụ…';renderStats();renderActivity();save();if(e.hp<=0||r.hp<=0){scheduleBattle(()=>finishBattle(r.hp>0&&e.hp<=0),850);return;}if(c.t>=180){r.hp=0;addLog('Trận chiến kéo dài quá 180 giây, bạn đã kiệt sức.','bad');save();scheduleBattle(()=>finishBattle(false),650);return;}scheduleBattle(combatTick,1000);
}
function skillUseful(q,hp,maxHp,energy,energyMax,shield,hasEnergyConsumers=true){return !!(q.damage||q.buff||q.haste||q.enemyPoison||q.bloodPact||(q.heal&&hp<maxHp)||(q.energy&&hasEnergyConsumers&&energy<energyMax-1)||(q.shield&&shield<=45-Math.min(3,q.shield)));}
function rivalCombatTick(r,c,e,s,hit,emit){if(r.hp<=0)return;const rivalBuild=buildStats(e.items,0,0,sectFor(e.sect||e.kind).id),rivalSkills=c.rivalSkills.slice().sort((a,b)=>skillOrder(a,b,e.items)),rivalDemandRate=rivalSkills.reduce((sum,k)=>{if(k.used)return sum;const it=e.items.find(x=>x.uid===k.uid),q=it?linkedSkill(it,e.items,e,rivalBuild):null;return sum+(q?(q.cost||0)/(q.cd||1):0);},0),hasEnergyConsumers=rivalDemandRate>(1+Math.floor((e.qi||0)/12))*.85;if(c.t%2===1)hit(Math.max(5,e.atk*.78),e.name+' · đòn cơ bản','enemy',0,e.crit||0);for(const k of rivalSkills){if(r.hp<=0)break;if(k.used||c.t<k.next)continue;const it=e.items.find(i=>i.uid===k.uid);if(!it)continue;const q=linkedSkill(it,e.items,e,rivalBuild);if(!q)continue;if(q.heal&&q.once&&e.hp>e.maxHp*.72)continue;if(c.rivalEnergy<q.cost||!skillUseful(q,e.hp,e.maxHp,c.rivalEnergy,12,c.enemyShield,hasEnergyConsumers))continue;c.rivalEnergy-=q.cost;k.next=c.t+q.cd;k.used=!!q.once;(c.rivalFired??=[]).push(k.uid);if(q.energy)c.rivalEnergy=Math.min(12,c.rivalEnergy+q.energy);if(q.damage){const raw=q.damage+(c.rivalBuff>0?4:0);const before=r.hp;hit(raw,e.name+' · '+q.label,q.kind,q.pierce||0,e.crit||0);if(q.drain)e.hp=Math.min(e.maxHp,e.hp+Math.ceil((before-r.hp)*q.drain));}if(q.heal){const h=Math.min(e.maxHp-e.hp,q.heal);e.hp+=h;if(h)addLog(e.name+' hồi '+h+' máu.','bad');}if(q.shield){const gain=Math.min(45-c.enemyShield,q.shield);c.enemyShield+=gain;if(gain)addLog(e.name+' tạo '+gain+' khiên.','bad');}if(q.burn)c.rivalBurn=Math.max(c.rivalBurn,q.burn);if(q.stun)applyInterrupt(c,'hero',q.stun);if(q.buff)c.rivalBuff=q.buff;}if(c.rivalBuff>0)c.rivalBuff--;}
function activeCombatLinks(r){
 const c=r.combat;if(r.phase!=='battle'||!c)return [];
 const links=[];
 for(const uid of c.fired||[]){const a=r.items.find(i=>i.uid===uid),q=a&&linkedSkill(a,r.items,r);if(!a||!q)continue;
  for(const b of r.items){if(a===b)continue;const cat=itemDef(b.id).cat;if(directionMatches(a,[b]).length){links.push({a:a.uid,b:b.uid,kind:q.kind||'qi'});continue;}if(!adjacent(a,b))continue;
   if(q.damage&&cat==='jade'||q.shield&&cat==='armor'||q.heal&&cat==='cauldron'||q.enemyPoison&&cat==='pill'||q.burn&&cat==='scroll'||q.damage&&cat==='beast'||q.haste&&ACTIVE[b.id])links.push({a:a.uid,b:b.uid,kind:q.kind||'qi'});
  }
 }return links;
}
function paintBagFired(r){
 const grid=$('bag-grid'),c=r.combat;if(!grid)return;
 const els=Array.from(grid.querySelectorAll('.bag-item')),byUid=new Map(els.map(el=>[el.dataset.uid,el]));
 grid.querySelector('.battle-link-layer')?.remove?.();
 for(const el of els){const uid=el.dataset.uid,k=(c?.skills||[]).find(x=>x.uid===uid),fired=r.phase==='battle'&&(c?.fired||[]).includes(uid);
  el.classList.toggle('casting-item',fired);let bar=el.querySelector('.bag-cd-bar');
  if(r.phase==='battle'&&c&&k){const it=r.items.find(i=>i.uid===uid),q=it&&linkedSkill(it,r.items,r)||ACTIVE[k.id],remain=Math.max(0,k.next-c.t),pct=k.used?0:Math.max(0,Math.min(100,100*(1-remain/Math.max(1,q.cd))));
   el.dataset.castKind=fired?(q.kind||'qi'):'';el.dataset.castState=k.used?'spent':k.disabledUntil>c.t?'disabled':k.waiting?'waiting':'';
   if(!bar){bar=document.createElement('div');bar.className='bag-cd-bar';bar.innerHTML='<i></i><small></small>';el.appendChild(bar);}
   bar.firstChild.style.width=pct+'%';bar.lastChild.textContent=k.used?'Đã dùng':k.disabledUntil>c.t?'Khóa':k.waiting?'Thiếu lực':remain?Math.ceil(remain)+'s':'Sẵn sàng';
  }else{delete el.dataset.castKind;delete el.dataset.castState;if(bar)bar.remove();}
 }
 if(r.phase==='battle'&&grid.getBoundingClientRect){const gr=grid.getBoundingClientRect(),lines=activeCombatLinks(r).map(({a,b,kind})=>{
   const x=byUid.get(a)?.getBoundingClientRect(),y=byUid.get(b)?.getBoundingClientRect();if(!x||!y)return '';
   const ax=x.left+x.width/2-gr.left,ay=x.top+x.height/2-gr.top,bx=y.left+y.width/2-gr.left,by=y.top+y.height/2-gr.top;
   return '<path class="battle-link '+esc(kind)+'" d="M'+ax+' '+ay+' L'+bx+' '+by+'"/>';
  }).join('');if(lines)grid.insertAdjacentHTML('beforeend','<svg aria-hidden="true" class="battle-link-layer">'+lines+'</svg>');}
}
function miniCombatLinks(r,w,h){const links=activeCombatLinks(r);if(!links.length)return '';const center=i=>{const d=dimsOf(shapeOf(i));return [(i.x+d.w/2)/w*100,(i.y+d.h/2)/h*100]};const paths=links.map(l=>{const a=r.items.find(i=>i.uid===l.a),b=r.items.find(i=>i.uid===l.b);if(!a||!b)return '';const [x,y]=center(a),[u,v]=center(b);return '<path class="battle-link '+esc(l.kind)+'" d="M'+x+' '+y+'L'+u+' '+v+'" vector-effect="non-scaling-stroke"/>';}).join('');return '<svg class="battle-link-layer" aria-hidden="true" viewBox="0 0 100 100" preserveAspectRatio="none">'+paths+'</svg>';}
function miniBattleBag(items,w,h,fired=[],meta={}){const dis=meta.disabled||new Set(),slw=meta.slowed||new Set(),r=current(),live=r.phase==='battle'&&items===r.items,c=r.combat;const linkSvg=live?miniCombatLinks(r,w,h):'';return `<div class="mini-bag" style="--bw:${w};--bh:${h}">${Array.from({length:w*h},(_,i)=>items!==current().items?'<i></i>':current().bagMask?.[i]==='0'?'<i class="pocket-void"></i>':pocketAt(current(),i)?'<i style="'+pocketStyle(pocketAt(current(),i),i)+'"></i>':'<i></i>').join('')}${items.map(it=>{const sh=shapeOf(it),d=dimsOf(sh),clip=shapeClipPolygon(sh,d),isDis=dis.has(it.uid),isSlw=slw.has(it.uid),k=live&&c?.skills?.find(sk=>sk.uid===it.uid),q=k&&linkedSkill(it,items,r),remaining=k?Math.max(0,k.next-c.t):0,cd=k?'<em class="mini-live-cd '+(k.waiting?'wait':k.used?'used':'')+'"><i style="width:'+(k.used?0:Math.min(100,Math.max(0,100*(1-remaining/Math.max(1,q?.cd||1)))))+'%"></i><small>'+(k.used?'Hết':isDis?'Khóa':k.waiting?'Thiếu lực':remaining?Math.ceil(remaining)+'s':'Sẵn')+'</small></em>':'';return `<span class="mini-item ${fired.includes(it.uid)?'mini-fired':''}${isDis?' mini-disabled':''}${isSlw?' mini-slowed':''}" style="left:${it.x/w*100}%;top:${it.y/h*100}%;width:${d.w/w*100}%;height:${d.h/h*100}%;clip-path:${clip};background:${itemDef(it.id).tone}66" title="${esc(itemDef(it.id).name)}">${miniBagArt(it,d)}${cd}${isDis?'<em class="mini-status-tag dis">🔒</em>':isSlw?'<em class="mini-status-tag slw">🌊</em>':''}</span>`;}).join('')}${linkSvg}</div>`;}
function miniBagArt(it,d){const angle=((it.rot||0)%4)*90,swap=angle%180!==0,a=artRect(shapeOf(it),d),w=a.w/d.w*100,h=a.h/d.h*100;return `<span style="position:absolute;left:${a.x/d.w*100}%;top:${a.y/d.h*100}%;width:${w}%;height:${h}%;overflow:hidden"><img src="${itemImage(it.id)}" alt="${esc(itemDef(it.id).name)}" style="position:absolute;left:50%;top:50%;max-width:none;width:${(swap?a.h/a.w:1)*94}%;height:${(swap?a.w/a.h:1)*94}%;transform:translate(-50%,-50%) rotate(${angle}deg);${ITEM_FILTERS[it.id]?'filter:'+ITEM_FILTERS[it.id]+';':''}"></span>`;}
function combatBags(r){const c=r.combat;return `<div class="combat-bags"><div><b>Hành trang của bạn</b>${miniBattleBag(r.items,bagW(),bagH(),c.fired||[])}</div><div><b>${r.enemy.items?'Hành trang đối thủ':'Kỹ năng bẩm sinh của đối thủ'}</b>${r.enemy.items?miniBattleBag(r.enemy.items,7,6,c.rivalFired||[]):`<p>${esc(r.enemy.name)} dùng kỹ năng bẩm sinh, không có túi đồ.</p><p>${esc(r.enemy.desc)}</p>`}</div></div>`;}
function combatDashboard(r){const c=r.combat;if(!c)return '';const playerBuild=stats();const enemyStatus=[c.enemyShield?'Thuẫn '+c.enemyShield:'',c.burn?'Thiêu đốt '+c.burn+'s':'',c.enemyPoison?'Trúng độc '+c.enemyPoison:'',c.enemyStun?'Ngắt chiêu':''].filter(Boolean).join(' · ')||'Bình thường';const heroStatus=[c.shield?'Thuẫn '+c.shield:'',c.poison?'Trúng độc '+c.poison+'s':'',c.rivalBurn?'Thiêu đốt '+c.rivalBurn+'s':'',c.heroStun?'Ngắt chiêu':'',c.buff?'Bạo khí '+c.buff+'s':''].filter(Boolean).join(' · ')||'Bình thường';return `<div class="spell-panel"><div class="spell-top"><div><span class="eyebrow">TRANG BỊ ĐANG VẬN HÀNH</span><b>${c.t}s · ${c.totals.casts} lần kích hoạt</b></div><div class="energy-meter"><span>THỂ LỰC <b>${c.energy}/${c.energyMax}</b></span><i><em style="width:${c.energy/c.energyMax*100}%"></em></i></div></div><div class="status-pair"><span>Bạn: ${heroStatus}</span><span>Địch: ${enemyStatus}${r.enemy.boss&&!r.enemy.items?' · Giai đoạn '+c.bossPhase+'/2':''}${r.enemy.items?' · Thể lực '+c.rivalEnergy+'/12':''}</span></div><div class="build-bonus-line">Hiệu lực hành trang: Kích phát +${playerBuild.burst}% · Hồi phục +${playerBuild.heal}</div><div class="spell-grid">${c.skills.map(k=>{const it=r.items.find(x=>x.uid===k.uid),q=it?linkedSkill(it,r.items,r,playerBuild):ACTIVE[k.id],d=itemDef(k.id),remain=Math.max(0,k.next-c.t),progress=k.used?100:Math.max(0,Math.min(100,100*(1-remain/q.cd))),active=(c.fired||[]).includes(k.uid);return `<div class="spell-tile ${active?'fired':''} ${k.used?'spent':''}" title="${esc(skillDescription(r.items.find(x=>x.uid===k.uid)))}"><img src="${itemImage(k.id)}" alt=""${itemImageStyle(k.id)}><div><b>${esc(d.name)}</b><small>${k.used?'Đã dùng':remain?remain+'s':k.waiting?'Thiếu thể lực':k.hold||'Sẵn sàng'}${q.cost?' · '+q.cost+' khí':''}${q.damage?' · ST '+q.damage:''}${q.heal?' · Hồi '+q.heal:''}${q.shield?' · Thuẫn '+q.shield:''}${q.energy?' · Khí +'+q.energy:''}</small><i><em style="width:${progress}%"></em></i></div></div>`;}).join('')}</div><div class="spell-totals"><span>Gây ra <b>${c.totals.damage}</b></span><span>Nhận vào <b>${c.totals.taken||0}</b></span><span>Hồi phục <b>${c.totals.healing}</b></span><span>Đã chặn <b>${c.totals.blocked}</b></span></div></div>`;}
function combatSummary(r){
 const c=r.combat;if(!c)return '';
 const dur=Math.max(1,c.t||1),dps=(c.totals.damage/dur).toFixed(1),starved=c.totals.starvedTicks||0;
 const scoreOf=x=>(x.damage||0)+(x.heal||0)+(x.shield||0)+(x.energy||0)*4+(x.haste||0)*5;
 const rows=Object.values(c.byItem).filter(x=>x.casts>0||(x.starved||0)>0).sort((a,b)=>scoreOf(b)-scoreOf(a));
 const maxScore=Math.max(1,...rows.map(scoreOf),c.totals.basicDamage||0);
 const stalled=Object.values(c.byItem).filter(x=>x.starved>0).sort((a,b)=>b.starved-a.starved)[0];
 const delay=stalled?esc(itemDef(stalled.id)?.name||'Trang bị')+' thiếu thể lực trong '+stalled.starved+' nhịp. ':'';
 const qiDiag=starved>0?`<span class="qi-diag warn">⚠ ${delay}Tổng cộng ${starved} lượt chờ của các món. </span>`:`<span class="qi-diag ok">✓ Thể lực thông suốt · không bị nghẽn</span>`;
 const barRow=(iconHtml,name,sub,valText,score,kind,starvedCount=0)=>{
  const pct=Math.max(4,Math.round(score/maxScore*100));
  return `<div class="dps-row"><div class="dps-head">${iconHtml}<div class="dps-name"><b>${esc(name)}</b><small>${esc(sub)}${starvedCount?` · <em class="starve-tag">nghẽn ${starvedCount}s</em>`:''}</small></div><strong class="dps-val">${esc(valText)}</strong></div><div class="dps-track"><i class="dps-fill fill-${kind}" style="width:${pct}%"></i></div></div>`;
 };
 const itemRows=rows.map(x=>{
  const d=itemDef(x.id),parts=[];
  if(x.damage)parts.push(`${x.damage} ST (${(x.damage/dur).toFixed(1)}/s)`);
  if(x.heal)parts.push(`+${x.heal} HP`);
  if(x.shield)parts.push(`+${x.shield} thuẫn`);
  if(x.energy)parts.push(`+${x.energy} khí`);
  if(x.haste)parts.push(`thúc tốc ×${x.haste}`);
  const kind=x.damage>=(x.heal||0)&&x.damage>=(x.shield||0)&&x.damage>0?'dmg':(x.heal||0)>=(x.shield||0)&&(x.heal||0)>0?'heal':(x.shield||0)>0?'shield':'qi';
  return barRow(`<img src="${itemImage(x.id)}" alt=""${itemImageStyle(x.id)}>`,d.name,`${x.casts} lần kích hoạt`,parts.join(' · ')||'Chưa kích hoạt',scoreOf(x),kind,x.starved||0);
 }).join('');
 const basicRow=(c.totals.basicDamage||0)>0?barRow(`<span class="dps-basic-ico">⚔</span>`,'Đòn đánh cơ bản','Theo chỉ số Công & Bạo',`${c.totals.basicDamage} ST (${(c.totals.basicDamage/dur).toFixed(1)}/s)`,c.totals.basicDamage,'basic',0):'';
 return `<div class="battle-summary"><div class="summary-top"><b>Chiến báo trang bị · ${c.t}s (${dps} ST/s)</b>${qiDiag}</div>${Object.entries(c.bonusLog||{}).map(([name,d])=>`<small>◆ ${esc(name)} · ${d} sát thương</small>`).join("")}<div class="summary-metrics"><span>Gây ra <b>${c.totals.damage}</b></span><span>Nhận vào <b>${c.totals.taken||0}</b></span><span>Hồi phục <b>${c.totals.healing}</b></span><span>Đã chặn <b>${c.totals.blocked}</b></span></div><p class="fight-verdict">${r.hp<=0?"Thất bại: máu cạn. ":r.enemy?.hp<=0?"Chiến thắng: hạ đối thủ, còn "+Math.ceil(r.hp)+" máu.":"Tổng kết các trang bị đã kích hoạt."} ${rows[0]?"Chủ lực: "+esc(itemDef(rows[0].id).name)+".":""}</p><div class="dps-list">${itemRows}${basicRow}</div></div>`;
}
function toggleBattleSpeed(){state.battleSpeed=state.battleSpeed===1?2:state.battleSpeed===2?4:1;const b=$('battle-speed-btn');if(b)b.textContent=`×${state.battleSpeed}`;toast(`Tốc độ giao chiến ×${state.battleSpeed}`);}
function toggleBattlePause(){const r=current();if(!r||r.phase!=='battle')return;state.battlePaused=!state.battlePaused;if(state.battlePaused){if(state.battleTimer){clearTimeout(state.battleTimer);state.battleTimer=null;}toast('⏸ Đã tạm dừng (nhấn Space để tiếp tục)');}else{toast('▶ Tiếp tục chiến đấu');scheduleBattle(combatTick,320);}const pb=$('battle-pause-btn');if(pb){pb.textContent=state.battlePaused?'▶':'⏸';pb.classList.toggle('is-paused',state.battlePaused);}}
function applyPostBattleHeroTraits(r){
 const tradeReady=r.items.some(a=>itemDef(a.id).cat==='talisman'&&ACTIVE[a.id]&&r.items.some(b=>b.uid!==a.uid&&['jade','stone'].includes(itemDef(b.id).cat)&&adjacent(a,b)));
 if(tradeReady){const gain=carries(r,'merchant_coin')?3:0;if(gain){r.gold+=gain;r.report.loot+=gain;ledger('Lộc bến chợ +'+gain+' đồng từ liên kết bùa và ngọc/đá.','good');}}

 if(r.sectId==='sword'&&(r.giongGrowth||0)<8){
  const fed=r.items.some(a=>itemDef(a.id).cat==='sword'&&r.items.some(b=>['pill','cauldron'].includes(itemDef(b.id).cat)&&adjacent(a,b)));
  if(fed){r.giongGrowth=(r.giongGrowth||0)+1;r.hp=Math.min(stats().hpMax,r.hp+10);ledger('Thánh Gióng trưởng thành tầng '+r.giongGrowth+'/8 (+2 Công, +10 Máu tối đa)!','good');}
 }
 if(r.sectId==='talisman'){
  const target=r.items.find(a=>itemDef(a.id).rarity==='common'&&!a.blessed&&ACTIVE[a.id]&&r.items.some(b=>['jade','stone'].includes(itemDef(b.id).cat)&&adjacent(a,b)));
  if(target){target.blessed=true;ledger('Chử Đồng Tử điểm hóa '+itemDef(target.id).name+' thành Báu vật (+35% hiệu lực)!','good');}
 }
}
function finishBattle(won){if(current()?.phase!=='battle')return;if(state.battleTimer){clearTimeout(state.battleTimer);state.battleTimer=null;}state.battlePaused=false;const r=initJourney(current());
 if(r.enemy?.ghost){
  const gName=r.enemy.name,summaryHtml=combatSummary(r),ret=r.ghostReturn;
  if(won){state.meta.ghostWins=(state.meta.ghostWins||0)+1;playCue('victory');ledger('🏆 Đánh bại '+gName+' trong trận Đấu thử!','good');}
  else{playCue('defeat');ledger('⚔ Thất bại trước '+gName+' trong trận Đấu thử.','bad');}
  if(ret){r.phase=ret.phase;r.hp=ret.hp;r.enemy=ret.enemy;r.combat=ret.combat;r.battleStarted=ret.battleStarted;r.round=ret.round;r.potions=ret.potions;}
  else{r.phase='map';r.enemy=null;r.combat=null;r.battleStarted=false;}
  delete r.ghostReturn;
  save();render();
  showModal(won?'🏆 Chiến Thắng Đấu thử!':'⚔ Bóng Ma Quá Mạnh!',`<p class="subcopy" style="margin-top:0">${won?'Chúc mừng! Đội hình hiện tại của bạn đã vượt qua <b>'+esc(gName)+'</b>. Máu và Thuốc thật của chuyến đi vẫn được giữ nguyên!':'Đội hình của <b>'+esc(gName)+'</b> đã giành phần thắng trong trận giao hữu. Máu và Thuốc thật của chuyến đi vẫn được giữ nguyên!'}</p>${summaryHtml}`,[{label:'Mở Bảng Vàng',secondary:true,onClick:openHallOfFame},{label:'Đóng'}]);
  return;
 }
 const n=nodeById(r.activeNode);const report=r.report,t=r.combat?.totals||{};report.battles++;report.damage+=t.damage||0;report.taken+=t.taken||0;report.healing+=t.healing||0;if(won){report.wins++;state.meta.battlesWon=(state.meta.battlesWon||0)+1;
 if(r.enemy.rivalId===undefined&&n?.type==='elite')unlockHero('ice','Thắng trận tinh anh');if(r.enemy.rivalId===undefined&&n?.type==='boss'&&r.region===1)unlockHero('fire','Vượt trùm Hồi I');
 const bonus=2*metaLv('hunt');if(bonus){r.gold+=bonus;report.loot+=bonus;ledger('Săn thưởng +'+bonus+' đồng','good');}if(r.enemy.rivalId!==undefined)report.duels++;cultivate(2+metaLv('field'));}if(won&&r.enemy.rivalId!==undefined){state.meta.rivalKills=(state.meta.rivalKills||0)+1;const a=r.rivals.find(x=>x.id===r.enemy.rivalId);a.alive=false;a.hp=0;a.last='Bị người chơi đánh bại';rivalLog('Ngươi đánh bại '+a.name+' tại '+n.label+'.');const loot=pocketWinnings(r,Math.floor(a.gold/2)+5);r.gold+=loot;r.report.loot+=loot;ledger('Thu '+loot+' đồng từ '+a.name+'.','good');autoFuseAfterBattle(r);applyPostBattleHeroTraits(r);r.phase='reward';r.rewardResume=true;r.rewardOptions=[...new Set(a.items.map(i=>i.id))].sort(()=>Math.random()-.5).slice(0,3);save();render();return;}if(!won&&r.enemy.rivalId!==undefined){const a=r.rivals.find(x=>x.id===r.enemy.rivalId);if(a)a.hp=Math.max(1,r.enemy.hp);}if(won){const loot=pocketWinnings(r,8+stageOf(n)*3+(n.type==='elite'?12:0)+(n.type==='boss'?20:0));r.gold+=loot;r.report.loot+=loot;ledger(`${r.enemy.name} bị đánh bại. Thu được ${loot} đồng.`,'good');autoFuseAfterBattle(r);applyPostBattleHeroTraits(r);if(n.type==='boss'){n.completed=true;r.completed.push(n.id);r.phase='victory';const firstClear=r.region>=(state.meta.maxFloor||1)?15:0;const campaignBonus=r.region===4?40:0;const ascReward=1+(r.ascension||0)*.1+(r.ascension>=10?.9:0);const earned=Math.round(((12+(r.region-1)*10)*difficulty(r).reward+firstClear+campaignBonus)*daoGainMult()*ascReward);if(r.region===4){state.meta.maxAscension=Math.min(10,Math.max(state.meta.maxAscension||0,(r.ascension||0)+1));}r.lastEarned=earned;r.firstClearBonus=firstClear;r.campaignClear=(r.region===4);state.meta.dao+=earned;state.meta.best=Math.max(state.meta.best,(r.region-1)*5+r.completed.length-1);playCue('victory');ledger((r.region===4?'🏆 BỐN DẤU THIÊNG HỘI TỤ (4 Vùng đất)! ':'Đã vượt ải Hồi '+r.region+(r.region<=4?'/4':'')+' · ')+'+'+earned+' Điểm tài'+(campaignBonus?' (gồm +40 thưởng Phá đảo)':'')+'.','good');endRecord(true,earned);}else{r.phase='reward';r.eliteRelicDrop=(n.type==='elite');r.eliteRelicClaimed=false;r.rewardOptions=rollRewards();if((r.potions||[]).length<3&&(n.type==='elite'||Math.random()<.45)){const gp=grantPotion(r);if(gp)ledger('Nhặt được Thuốc '+gp.icon+' '+gp.name+'!','good');}}}else{r.phase='defeat';const baseDao=(r.region-1)*10+Math.floor(r.completed.length*1.5);const earned=Math.max(2,Math.round(baseDao*difficulty(r).reward*daoGainMult()));r.lastEarned=earned;state.meta.dao+=earned;state.meta.best=Math.max(state.meta.best,(r.region-1)*5+r.completed.length-1);endRecord(false,earned);playCue('defeat');ledger(`Dừng bước tại Hồi ${r.region}. +${earned} Điểm tài mang về Sân võ.`,'bad');}save();render();}
function resolveReward(){const r=current();if(!['reward','treasure','event'].includes(r.phase)||state.pending||requireEliteRelic(r))return;if(r.rewardResume){r.rewardResume=false;r.rewardOptions=[];const n=nodeById(r.activeNode);if(n.type==='boss'){r.phase='finalboss';}else continueLocation(n);save();render();return;}completeNode();}
function completeNode(){const r=current(),n=nodeById(r.activeNode);if(!n||n.completed||state.pending||!['reward','treasure','event','rest','merchant','claimed'].includes(r.phase))return;if(!n.completed){n.completed=true;r.completed.push(n.id);cultivate(3);}r.activeNode=null;r.selectedNode=null;r.phase='map';r.pocketShop=null;r.shopPotion=null;r.rewardResume=false;r.blessingPending=false;r.eliteRelicDrop=false;r.eliteRelicClaimed=false;r.event=null;r.rewardOptions=[];r.shop=[];state.pending=null;state.pendingSource=null;state.selected=null;save();render();toast('Địa điểm đã thám hiểm xong. Chọn lối đi kế tiếp.');}
function pickReward(id){if(current().phase!=='reward'||!current().rewardOptions.includes(id)||requireEliteRelic(current()))return;if(state.pending){if(state.pendingSource?.type!=='reward'){toast('Đang có vật phẩm chờ đặt.');return;}if(state.pending.id===id){state.pending=null;state.pendingSource=null;save();render();toast('Đã bỏ chọn '+itemDef(id).name+'.');return;}}state.pending=makeItem(id);state.pendingSource={type:'reward'};state.selected=null;save();render();toast('Đang cầm '+itemDef(id).name+'. Bấm ô trống để đặt hoặc chọn món khác.');}
function pickTreasure(id){if(current().phase!=='treasure'||!current().rewardOptions.includes(id))return;if(state.pending){if(state.pendingSource?.type!=='treasure'){toast('Đang có vật phẩm chờ đặt.');return;}if(state.pending.id===id){state.pending=null;state.pendingSource=null;save();render();toast('Đã bỏ chọn '+itemDef(id).name+'.');return;}}state.pending=makeItem(id);state.pendingSource={type:'treasure'};state.selected=null;save();render();toast('Đang cầm '+itemDef(id).name+'. Bấm ô trống để đặt hoặc chọn món khác.');}
const RESERVE_LIMIT=48;
let reservePage=0;
function canArrange(r=current()){return !!r&&!['battle','defeat','victory'].includes(r.phase);}
function reserveItems(r=current()){return r.reserve??=[];}
function selectedGear(r=current()){return r.items.find(i=>i.uid===state.selected)||reserveItems(r).find(i=>i.uid===state.selected);}
function reserveValid(r,p=null){if(r.reserveHealthCredit!==undefined&&(!Number.isFinite(r.reserveHealthCredit)||r.reserveHealthCredit<0||r.reserveHealthCredit>5000))return false;const a=r.reserve??[];if(!Array.isArray(a)||a.length>RESERVE_LIMIT)return false;const all=[...r.items,...a,...(p?[p]:[])];return a.every(i=>i&&typeof i.uid==='string'&&itemDef(i.id)&&!itemDef(i.id).curse&&Number.isInteger(i.rot)&&i.rot>=0&&i.rot<4)&&new Set(all.map(i=>i.uid)).size===all.length;}
function resetReserveCredit(r=current()){if(r)r.reserveHealthCredit=0;}
function storeGear(uid){
 const r=current(),a=reserveItems(r);if(!canArrange(r)||a.length>=RESERVE_LIMIT){toast('Kho dự trữ không còn chỗ hoặc đang giao chiến.');return false;}
 const i=r.items.findIndex(x=>x.uid===uid);if(i<0)return false;
 const it=r.items[i];if(itemDef(it.id).curse){toast('Vật nguyền phải được giải tại Chợ hoặc Suối.');return false;}
 r.items.splice(i,1);a.push({...it,x:0,y:0});const max=stats().hpMax;if(r.hp>max){r.reserveHealthCredit=(r.reserveHealthCredit||0)+r.hp-max;r.hp=max;}state.selected=it.uid;reservePage=Math.floor((a.length-1)/reservePageSize());save();render();toast('Đã cất '+itemDef(it.id).name+' · không còn hiệu lực trong trận.');return true;
}
function storePending(){
 const r=current(),p=state.pending,src=state.pendingSource;if(!p||!canArrange(r))return false;if(itemDef(p.id).curse){toast('Vật nguyền không thể cất.');return false;}if(reserveItems(r).length>=RESERVE_LIMIT){toast('Kho dự trữ đã đầy.');return false;}if(src?.type==='reward'&&requireEliteRelic(r)){toast('Chọn bảo vật tinh anh trước.');return false;}
 reserveItems(r).push({...p,x:0,y:0});reservePage=Math.floor((r.reserve.length-1)/reservePageSize());state.pending=null;state.pendingSource=null;state.selected=null;
 if(src?.type==='shop')ledger('Mua '+itemDef(p.id).name+' · -'+src.price+' đồng, cất vào kho.','good');
 if(['reward','treasure','event'].includes(src?.type)){resolveReward();return true;}
 save();render();toast('Đã cất '+itemDef(p.id).name+' vào kho dự trữ.');return true;
}
function equipReserve(uid,x,y){
 const r=current();if(!canArrange(r)||state.pending)return false;const a=reserveItems(r),i=a.findIndex(it=>it.uid===uid);if(i<0)return false;
 const it=a[i];if(!canPlace(it,x,y,r.items,it.uid)){toast('Không đủ ô trong túi.');return false;}
 a.splice(i,1);r.items.push({...it,x,y});const recovered=Math.min(r.reserveHealthCredit||0,Math.max(0,stats().hpMax-r.hp));r.hp+=recovered;r.reserveHealthCredit=Math.max(0,(r.reserveHealthCredit||0)-recovered);state.selected=uid;save();render();toast('Đã đưa '+itemDef(it.id).name+' vào túi chiến đấu.');return true;
}
function equipReserveAuto(uid){const r=current(),it=reserveItems(r).find(i=>i.uid===uid);if(!it||state.pending||!canArrange(r))return false;for(let i=0;i<4;i++){const rotated={...it,rot:(it.rot+i)%4},pos=firstFit(rotated,r.items);if(pos){it.rot=rotated.rot;return equipReserve(uid,pos.x,pos.y);}}toast('Túi không đủ chỗ · cất bớt đồ hoặc chọn vị trí khác.');return false;}
function reservePageSize(){return typeof window!=='undefined'&&window.innerWidth<=680?6:8;}
function renderReserve(){const root=$('reserve-grid'),r=current();if(!root||!r)return;const a=reserveItems(r),size=reservePageSize(),pages=Math.max(1,Math.ceil(a.length/size));reservePage=Math.max(0,Math.min(reservePage,pages-1));
 $('reserve-count').textContent=a.length+'/'+RESERVE_LIMIT+' món · Không có hiệu lực';
 $('reserve-page').textContent=(reservePage+1)+'/'+pages;
 $('reserve-prev').disabled=reservePage===0;$('reserve-next').disabled=reservePage>=pages-1;
 $('reserve-store').disabled=!canArrange(r)||a.length>=RESERVE_LIMIT||(!state.pending&&!r.items.some(i=>i.uid===state.selected&&!itemDef(i.id).curse));$('reserve-store').textContent=state.pending?'Cất món đang nhận':'Cất món đã chọn';
 $('reserve-equip').disabled=!canArrange(r)||!!state.pending||!a.some(i=>i.uid===state.selected);
 root.innerHTML=Array.from({length:size},(_,k)=>{const it=a[reservePage*size+k];return it?'<button class="reserve-slot filled '+(it.uid===state.selected?'selected':'')+'" data-reserve-uid="'+esc(it.uid)+'" title="'+esc(itemDef(it.id).name)+'" aria-label="'+esc(itemDef(it.id).name)+'" '+(!canArrange(r)||state.pending?'disabled':'')+'>'+imageOrFallback(it.id)+'<span>'+esc(itemDef(it.id).name)+(it.upgraded?' +1':'')+'</span></button>':'<button type="button" class="reserve-slot empty" data-reserve-empty aria-label="Cất vào kho" '+(!canArrange(r)?'disabled':'')+'>+</button>';}).join('');
 root.querySelectorAll('[data-reserve-uid]').forEach(b=>{b.onclick=()=>{state.selected=b.dataset.reserveUid;renderBag();renderItemDetail();};let drag=null;
 b.addEventListener('pointerdown',e=>{if(e.button!==0||!canArrange(r)||state.pending)return;drag={x:e.clientX,y:e.clientY,id:e.pointerId};b.setPointerCapture?.(e.pointerId);});
 b.addEventListener('pointerup',e=>{if(!drag||drag.id!==e.pointerId)return;const moved=Math.hypot(e.clientX-drag.x,e.clientY-drag.y)>8;drag=null;if(!moved)return;const g=$('bag-grid'),cell=g.querySelector('.bag-cell');if(!cell)return;const gr=cell.getBoundingClientRect(),gap=parseFloat(getComputedStyle(g).columnGap)||4;const x=Math.floor((e.clientX-gr.left)/(gr.width+gap)),y=Math.floor((e.clientY-gr.top)/(gr.height+gap));if(x>=0&&y>=0&&x<bagW()&&y<bagH()){e.preventDefault();equipReserve(b.dataset.reserveUid,x,y);}});
 b.addEventListener('pointercancel',()=>drag=null);
 });
 root.querySelectorAll('[data-reserve-empty]').forEach(b=>b.onclick=()=>{if(state.pending)storePending();else if(state.selected)storeGear(state.selected);});
}
function placePending(x,y){const p=state.pending;if(!p)return;if(state.pendingSource?.type==='reward'&&requireEliteRelic(current())){toast('Hủy món đang cầm, nhận bảo vật tinh anh trước.');return;}if(!canPlace(p,x,y)){toast('Vị trí này bị chiếm hoặc không đủ chỗ.');return;}p.x=x;p.y=y;current().items.push(p);playCue('place');const src=state.pendingSource;state.pending=null;state.pendingSource=null;state.selected=null;if(src?.type==='reward'||src?.type==='treasure'||src?.type==='event'){resolveReward();}else{if(src?.type==='shop')ledger('Mua '+itemDef(p.id).name+' · -'+src.price+' đồng.','good');save();render();toast('Đã đặt vật phẩm vào hành trang.');}}
function cancelPending(){if(!state.pending)return;const src=state.pendingSource;if(src?.type==='blessing'||src?.type==='reforge'){if(!confirm('Bỏ vật phẩm đang cầm?'))return;state.pending=null;state.pendingSource=null;save();render();toast('Đã bỏ vật phẩm.');return;}
if(src?.type==='event'){if(!confirm('Bỏ vật phẩm chuyện dọc đường? Chi phí đã trả không được hoàn lại.'))return;state.pending=null;state.pendingSource=null;completeNode();return;}if(src?.type==='shop'){current().gold+=src.price;current().report.spent=Math.max(0,current().report.spent-src.price);current().shop[src.index]={id:state.pending.id,price:src.price};}state.pending=null;state.pendingSource=null;save();render();toast('Đã hủy thao tác đặt đồ.');}
function buyShop(index){if(current().phase!=='merchant'||!Number.isInteger(index)||index<0)return;const offer=current().shop[index];if(!offer||state.pending||!itemDef(offer.id)||!Number.isSafeInteger(offer.price)||offer.price<0)return;if(current().gold<offer.price){toast('Không đủ đồng.');return;}current().gold-=offer.price;current().report.spent+=offer.price;current().shop[index]=null;state.pending=makeItem(offer.id);state.pendingSource={type:'shop',price:offer.price,index};state.selected=null;save();render();toast('Đã mua vật phẩm. Hãy đặt vào túi.');}
const CURSE_IDS=['curse_tam_ma','curse_da_am','curse_bua_troi'];
function cursesInBag(r=current()){return (r?.items||[]).filter(i=>itemDef(i.id)?.curse);}
function addCurseToBag(r=current(),curseId=null){
 const id=curseId||CURSE_IDS[Math.floor(Math.random()*CURSE_IDS.length)];
 const c=makeItem(id),d=itemDef(id);
 const pos=firstFit(c,r.items,c.uid);
 if(pos){c.x=pos.x;c.y=pos.y;r.items.push(c);r.hp=Math.max(1,Math.min(r.hp,stats().hpMax));playCue('curse');ledger('⚠ Dính Vật Nguyền '+d.name+' vào túi hành trang!','bad');return {placed:true,id,name:d.name};}
 r.hp=Math.max(1,r.hp-15);playCue('curse');ledger('⚠ Túi đã đầy, Vật Nguyền '+d.name+' phản phệ −15 HP!','bad');return {placed:false,id,name:d.name};
}
function shopReforgeCandidates(r=current()){return (r?.items||[]).filter(it=>!['stone','curse'].includes(itemDef(it.id).cat)&&itemDef(it.id).rarity!=='mythic');}
function shopEnchantCandidates(r=current()){return (r?.items||[]).filter(it=>ACTIVE[it.id]&&!it.enchant&&!itemDef(it.id).curse);}
function openShopReforgeModal(){
 const r=current();if(!r||r.phase!=='merchant'||state.pending)return;
 const cost=shopServiceCost('reforge'),list=shopReforgeCandidates(r);
 if(r.gold<cost){toast('Không đủ '+cost+' đồng để Đúc lại.');return;}
 if(!list.length){toast('Không có trang bị phù hợp để Đúc lại.');return;}
 showModal('⚒ Tẩy Luyện · Đúc Lại Trang Bị ('+cost+' đồng)',
  '<p class="subcopy" style="margin-top:0">Chọn 1 trang bị để đúc thành món ngẫu nhiên khác <b>cùng độ hiếm</b> (giữ nguyên bậc +1 nếu có).</p><div class="rest-upgrade-grid">'+
  list.map(it=>{const d=itemDef(it.id);return `<button class="choice-card upgrade-pick-card" data-reforge-uid="${it.uid}"><img src="${itemImage(d.id)||''}" alt=""><span><b>${esc(d.name)}${it.upgraded?' +1':''}</b><small>${d.rarity.toUpperCase()} · Đổi sang món cùng bậc</small></span></button>`;}).join('')+
  '</div>',[{label:'Đóng'}]);
 $('modal-body').querySelectorAll('[data-reforge-uid]').forEach(b=>b.onclick=()=>doShopReforge(b.dataset.reforgeUid));
}
function doShopReforge(uid){
 const r=current();if(!r||r.phase!=='merchant'||state.pending)return;
 const cost=shopServiceCost('reforge'),idx=r.items.findIndex(x=>x.uid===uid);
 if(idx<0||r.gold<cost)return;
 const old=r.items[idx],oldDef=itemDef(old.id);
 const pool=ITEMS.filter(x=>x.id!==old.id&&x.rarity===oldDef.rarity&&!['stone','curse'].includes(x.cat)&&(!x.sectOnly||x.sectOnly===r.sectId));
 if(!pool.length){toast('Không tìm thấy món cùng bậc khác để đúc.');return;}
 const newDef=pool[Math.floor(Math.random()*pool.length)];
 r.gold-=cost;r.report.spent+=cost;r.shopReforged=true;
 r.items.splice(idx,1);
 const newIt=makeItem(newDef.id);
 if(old.upgraded)newIt.upgraded=true;
 if(old.blessed)newIt.blessed=true;
 const placed=placeOrPending(newIt,r,'reforge');
 playCue('forge');
 ledger('Đúc lại '+oldDef.name+' → '+newDef.name+' · -'+cost+' đồng.','good');
 hideModal();save();render();toast('Đúc lại thành '+newDef.name+(placed?'!':' — hãy đặt vào túi!'));
}
function openShopEnchantModal(){
 const r=current();if(!r||r.phase!=='merchant'||state.pending)return;
 const cost=shopServiceCost('enchant'),list=shopEnchantCandidates(r);
 if(r.gold<cost){toast('Không đủ '+cost+' đồng để Khắc Ấn.');return;}
 if(!list.length){toast('Không có trang bị chủ động nào chưa khắc ấn.');return;}
 let chosenUid=list[0].uid;
 const draw=()=>{
  showModal('✦ Khắc Ấn Ngũ Hành ('+cost+' đồng)',
   '<p class="subcopy" style="margin-top:0"><b>Bước 1:</b> Chọn trang bị chủ động · <b>Bước 2:</b> Chọn 1 Ấn Chú Ngũ Hành vĩnh viễn.</p>'+
   '<div class="enchant-step-items">'+list.map(it=>{const d=itemDef(it.id);return `<button type="button" class="enchant-item-pill${it.uid===chosenUid?' active':''}" data-enc-uid="${it.uid}">${esc(d.name)}${it.upgraded?' +1':''}</button>`;}).join('')+'</div>'+
   '<div class="choice-row" style="margin-top:10px">'+Object.values(ENCHANTS).map(en=>`<button class="choice-card" data-enc-id="${en.id}"><span class="choice-symbol">${en.icon}</span><span><b>${en.name}</b><small>${en.desc}</small></span></button>`).join('')+'</div>',
   [{label:'Đóng'}]);
  $('modal-body').querySelectorAll('[data-enc-uid]').forEach(b=>b.onclick=()=>{chosenUid=b.dataset.encUid;draw();});
  $('modal-body').querySelectorAll('[data-enc-id]').forEach(b=>b.onclick=()=>doShopEnchant(chosenUid,b.dataset.encId));
 };
 draw();
}
function doShopEnchant(uid,encId){
 const r=current();if(!r||r.phase!=='merchant'||state.pending)return;
 const cost=shopServiceCost('enchant'),it=r.items.find(x=>x.uid===uid),en=ENCHANTS[encId];
 if(!it||!en||it.enchant||r.gold<cost)return;
 r.gold-=cost;r.report.spent+=cost;r.shopEnchanted=true;it.enchant=encId;
 playCue('blessing');
 ledger('Khắc '+en.icon+' '+en.name+' lên '+itemDef(it.id).name+' · -'+cost+' đồng!','good');
 hideModal();save();render();toast('Đã khắc '+en.name+' lên '+itemDef(it.id).name+'!');
}
function shopServiceCost(kind){const disc=metaLv('shop')*2,act=Math.min(4,Math.max(1,current()?.region||1));return kind==='enchant'?Math.max(8,17-disc):kind==='reforge'?Math.max(4,11-disc):kind==='cleanse'?Math.max(6,12-disc):kind==='heal'?Math.max(4,8+act*2-disc):Math.max(2,5+act-disc);}
function shopPotionOffer(r=current()){if(!r.shopPotion)r.shopPotion=randomPotionId();return POTIONS[r.shopPotion]||POTIONS.hp_pot;}
function shopService(kind){resetReserveCredit();const r=current();if(r.phase!=='merchant'||state.pending)return;if(kind==='potion'){const pot=shopPotionOffer(r),pc=Math.max(4,pot.price-metaLv('shop'));if(r.shopPotionBought||(r.potions||[]).length>=3||r.gold<pc)return;r.gold-=pc;r.report.spent+=pc;r.shopPotionBought=true;grantPotion(r,pot.id);playCue('buy');ledger('Mua Thuốc '+pot.icon+' '+pot.name+' · -'+pc+' đồng.','good');toast('Đã mua '+pot.icon+' '+pot.name+'!');save();render();return;}const cost=shopServiceCost(kind);const curses=cursesInBag(r);if(r.gold<cost||kind==='heal'&&(r.shopHealed||r.hp>=stats().hpMax)||kind==='refresh'&&r.shopRefreshed||kind==='cleanse'&&!curses.length)return;r.gold-=cost;r.report.spent+=cost;if(kind==='heal'){r.shopHealed=true;const h=Math.min(stats().hpMax-r.hp,Math.ceil(stats().hpMax*.30));r.hp+=h;ledger('Mua thuốc tại chợ · -'+cost+' đồng, hồi '+h+' HP.','good');}else if(kind==='cleanse'){const lost=curses[0];r.items=r.items.filter(x=>x.uid!==lost.uid);playCue('cleanse');ledger('Giải Nguyền '+itemDef(lost.id).name+' tại chợ · -'+cost+' đồng.','good');toast('Đã thanh tẩy '+itemDef(lost.id).name+' khỏi túi!');}else{r.shopRefreshed=true;r.shop=rollShop();ledger('Đổi hàng ở chợ · -'+cost+' đồng.');}save();render();}
function leaveMerchant(){if(current().phase!=='merchant')return;if(state.pending){toast('Đặt hoặc hủy vật phẩm đang cầm trước.');return;}completeNode();}
function chooseEvent(i){resetReserveCredit();if(current().phase!=='event'||!current().event?.choices[i])return;if(state.pending){toast('Hãy đặt vật phẩm đang cầm trước.');return;}const r=current(),ev=r.event,c=ev.choices[i];
 const blocked=eventChoiceBlocked(r,c);if(blocked){toast(blocked);return;}
 if(ev.npcId!==undefined){
  const npc=FRIENDLY_NPCS.find(x=>x.id===ev.npcId);if(!npc)return;
  if(!(r.npcSeen??=[]).includes(npc.id))r.npcSeen.push(npc.id);const promises=r.npcPromises??={};if(ev.returnVisit){if(promises[npc.id]?.done)return;promises[npc.id]={...promises[npc.id],done:true};}else if(!promises[npc.id])promises[npc.id]={region:r.region,done:false};
  unlockHero(npc.hero,'Được '+npc.name+' giúp đỡ');
  (r.npcHistory??=[]).push({id:npc.id,region:r.region,choice:c.title,detail:c.desc});r.npcHistory=r.npcHistory.slice(-40);
  if(c.npcUpgrade||c.npcPotion||c.npcCleanse||c.npcFullHeal||c.foresight){
   r.gold-=c.cost||0;r.report.spent+=c.cost||0;
   if(c.npcUpgrade)r.items.find(i=>i.uid===c.npcUpgrade).upgraded=true;
   if(c.npcPotion)grantPotion(r,c.npcPotion);
   if(c.npcCleanse)r.items=r.items.filter(i=>i.uid!==c.npcCleanse);
   if(c.npcFullHeal)r.hp=stats().hpMax;
   if(c.foresight)r.mapForesight=true;
   ledger(npc.name+' · '+c.title+' ('+c.desc+')','good');completeNode();return;
  }
 }
 if(c.pledge){if(carries(current(),'shell'))return;(current().gifts??=[]).push('shell');current().pledge=true;current().hp=Math.min(current().hp,stats().hpMax)}
 if(c.swordPact){const r=current();r.hpPenaltyPct=(r.hpPenaltyPct||0)+.25;r.hp=Math.max(1,Math.min(r.hp,stats().hpMax));const gid=r.items.some(i=>i.id==='mythic_thunder_sword')?'ancient_sword':'mythic_thunder_sword';ledger('Lời hẹn Rùa Vàng: Nhận Gươm Thần, mất 25% máu tối đa!','good');state.pending=makeItem(gid);state.pendingSource={type:'event'};state.selected=null;save();render();toast('Nhận Gươm Thần! Đặt vào túi hành trang.');return;}
 if(c.sacrificeRare){const r=current();const idx=r.items.findIndex(i=>['rare','epic','mythic'].includes(itemDef(i.id).rarity));if(idx<0){toast('Trong túi chưa có trang bị từ bậc Hiếm trở lên để hiến.');return;}const lost=r.items.splice(idx,1)[0];const pool=Object.keys(gifts).filter(k=>!carries(r,k));if(pool.length){const g=pool[Math.floor(Math.random()*pool.length)];(r.gifts??=[]).push(g);ledger('Hiến '+itemDef(lost.id).name+' cho Rùa Vàng → nhận Bảo vật '+gifts[g][0]+'!','good');toast('Nhận Bảo vật: '+gifts[g][0]);}else{r.gold+=25;ledger('Hiến '+itemDef(lost.id).name+' → đã đủ bảo vật, nhận +25 đồng.','good');}completeNode();return;}
 if(c.foresight){current().mapForesight=true;ledger('Rùa Vàng chỉ đường: soi trước phần thưởng toàn bản đồ tầng này!','good');toast('Đã mở Thiên Nhãn Soi Đường trên bản đồ!');completeNode();return;}if(c.cost&&current().gold<c.cost){toast('Không đủ đồng.');return;}if(c.hp<0&&current().hp<=-c.hp){toast('Máu không đủ để chọn cách này.');return;}if(c.cost){current().gold-=c.cost;current().report.spent+=c.cost;}ledger(current().event.title+' · '+c.title+' ('+c.desc+')','good');if(c.gainRelic){const g=randomUnusedGift(current());if(g){(current().gifts??=[]).push(g);ledger('Nhận Bảo vật '+gifts[g][0]+'!','good');toast('Nhận Bảo vật: '+gifts[g][0]);}else{current().gold+=25;ledger('Đã đủ bảo vật, nhận +25 đồng.','good');}}if(c.curse)addCurseToBag(current());if(c.kind==='item'){if(c.hp)current().hp=Math.max(1,Math.min(stats().hpMax,current().hp+c.hp));const id=c.itemId&&itemDef(c.itemId)?c.itemId:eventItem(c.pool);state.pending=makeItem(id);state.pendingSource={type:'event'};state.selected=null;save();render();toast('Đã nhận vật phẩm từ chuyện dọc đường. Hãy đặt vào túi.');return;}if(c.hp)current().hp=Math.max(1,Math.min(stats().hpMax,current().hp+c.hp));if(c.gold)current().gold+=c.gold;if(c.dao)state.meta.dao+=c.dao;if(c.exp)cultivate(c.exp);completeNode();}
function randomUnusedGift(r){const pool=Object.keys(gifts).filter(k=>!carries(r,k));return pool.length?pool[Math.floor(Math.random()*pool.length)]:null;}
function randomItemByRarities(r,rarities){const sid=r?.sectId||null;const pool=ITEMS.filter(x=>rarities.includes(x.rarity)&&x.cat!=='stone'&&x.cat!=='curse'&&(!x.sectOnly||x.sectOnly===sid));return pool.length?pool[Math.floor(Math.random()*pool.length)].id:randomItem([],sid);}
function placeOrPending(it,r,sourceType){
 for(let rot=0;rot<4;rot++){it.rot=rot;const pos=firstFit(it,r.items,it.uid);if(pos){it.x=pos.x;it.y=pos.y;r.items.push(it);return true;}}
 it.rot=0;state.pending=it;state.pendingSource={type:sourceType};state.selected=null;return false;
}
function openStartingBlessing(){
 const r=current();if(!r||!r.blessingPending||r.completed.length>1)return;
 const choices=[
  {id:'relic',sym:'◆',title:'Nhận 1 Bảo vật ngẫu nhiên',desc:'Hiệu lực xuyên suốt chuyến đi, không chiếm ô túi đồ.'},
  {id:'gold',sym:'₫',title:'+25 đồng & Hồi đầy máu',desc:'Dư dả lộ phí để mua sắm mạnh tay ở Chợ phiên đầu tiên.'},
  {id:'transform',sym:'↻',title:'Biến đổi 1 trang bị khởi đầu',desc:'Đổi ngẫu nhiên 1 món hiện có thành trang bị bậc Hiếm hoặc Sử Thi.'},
  {id:'pact',sym:'♥',title:'Khế ước Mạo hiểm · +1 Bảo vật & +1 đồ Sử Thi',desc:'Đánh đổi: mất vĩnh viễn 20% máu tối đa trong chuyến này.'},
  {id:'curse_greed',sym:'☠',title:'Kho Báu Bị Nguyền · +1 Bảo vật & +45 đồng',desc:'Đánh đổi: dính 1 Vật Nguyền chiếm ô vào túi hành trang.'}
 ];
 showModal('✦ Lời Chúc Đầu Chuyến · Thần Rùa Ban Phúc',
  '<p class="subcopy" style="margin-top:0">Chọn một lời chúc trước khi lên đường.</p><div class="choice-row blessing-row">'+
  choices.map(c=>`<button class="choice-card blessing-card${['pact','curse_greed'].includes(c.id)?' blessing-pact':''}" data-blessing="${c.id}"><span class="choice-symbol">${c.sym}</span><span><b>${c.title}</b><small>${c.desc}</small></span></button>`).join('')+
  '</div>',[{label:'Để sau (Xem túi trước)'}]);
 $('modal-body').querySelectorAll('[data-blessing]').forEach(b=>b.onclick=()=>applyStartingBlessing(b.dataset.blessing));
}
function applyStartingBlessing(choice){
 const r=current();if(!r||!r.blessingPending||r.completed.length>1)return;
 if(!['relic','gold','transform','pact','curse_greed'].includes(choice))return;
 r.blessingPending=false;
 let msg='';
 if(choice==='relic'){
  const g=randomUnusedGift(r);
  if(g){(r.gifts??=[]).push(g);msg='Lời chúc đầu chuyến: Nhận Bảo vật '+gifts[g][0]+'!';}
  else{r.gold+=30;msg='Lời chúc đầu chuyến: Đã đủ bảo vật, nhận +30 đồng!';}
  playCue('forge');
 }else if(choice==='gold'){
  r.gold+=25;r.hp=stats().hpMax;
  msg='Lời chúc đầu chuyến: +25 đồng và hồi đầy máu!';
  playCue('click');
 }else if(choice==='transform'){
  const commons=r.items.filter(x=>itemDef(x.id).rarity==='common');
  const target=commons.length?commons[Math.floor(Math.random()*commons.length)]:r.items[Math.floor(Math.random()*r.items.length)];
  const lostName=target?itemDef(target.id).name:'';
  if(target)r.items=r.items.filter(x=>x.uid!==target.uid);
  const newIt=makeItem(randomItemByRarities(r,['rare','epic']));
  const placed=placeOrPending(newIt,r,'blessing');
  msg='Lời chúc đầu chuyến: Đổi '+lostName+' thành '+itemDef(newIt.id).name+(placed?' (đã xếp vào túi)!':' — hãy đặt vào túi!');
  playCue('forge');
 }else if(choice==='pact'){
  r.hpPenaltyPct=(r.hpPenaltyPct||0)+.20;
  r.hp=Math.max(1,Math.min(r.hp,stats().hpMax));
  const g=randomUnusedGift(r);
  if(g)(r.gifts??=[]).push(g);
  const ep=makeItem(randomItemByRarities(r,['epic']));
  const placed=placeOrPending(ep,r,'blessing');
  msg='Khế ước Mạo hiểm (-20% HP tối đa): Nhận '+(g?'Bảo vật '+gifts[g][0]+' & ':'')+itemDef(ep.id).name+(placed?'!':' — hãy đặt vào túi!');
  playCue('forge');
 }else if(choice==='curse_greed'){
  r.gold+=45;
  const g=randomUnusedGift(r);
  if(g)(r.gifts??=[]).push(g);
  const cr=addCurseToBag(r);
  msg='Kho Báu Bị Nguyền: +45 đồng'+(g?' & Bảo vật '+gifts[g][0]:'')+' · Dính '+cr.name+'!';
  playCue('forge');
 }
 ledger(msg,'good');
 hideModal();save();render();toast(msg);
}
function upgradableBagItems(r=current()){
 return (r?.items||[]).filter(it=>!it.upgraded&&!['stone','curse'].includes(itemDef(it.id).cat)&&(ACTIVE[it.id]||Object.keys(itemDef(it.id).stats||{}).some(k=>k!=='gold')));
}
function openRestCleansePicker(){
 const r=current();if(!r||r.phase!=='rest'||state.pending)return;
 const list=cursesInBag(r);if(!list.length){toast('Trong túi không có Vật Nguyền.');return;}
 if(list.length===1){cleanseCurseAtRest(list[0].uid);return;}
 showModal('✦ Giải Nguyền tại Suối Tĩnh Dưỡng','<p class="subcopy" style="margin-top:0">Chọn 1 Vật Nguyền trong túi để thanh tẩy vĩnh viễn (miễn phí).</p><div class="rest-upgrade-grid">'+list.map(it=>{const d=itemDef(it.id);return `<button class="choice-card upgrade-pick-card curse-pick-card" data-cleanse-uid="${it.uid}"><img src="${itemImage(d.id)}" alt="${esc(d.name)}"><span><b>${esc(d.name)}</b><small>${esc(d.desc)}</small></span></button>`;}).join('')+'</div>',[{label:'Quay lại'}]);
 $('modal-body').querySelectorAll('[data-cleanse-uid]').forEach(b=>b.onclick=()=>cleanseCurseAtRest(b.dataset.cleanseUid));
}
function cleanseCurseAtRest(uid){
 const r=current();if(!r||r.phase!=='rest'||state.pending)return;
 const idx=r.items.findIndex(x=>x.uid===uid&&itemDef(x.id)?.curse);if(idx<0)return;
 const lost=r.items.splice(idx,1)[0],d=itemDef(lost.id);
 playCue('cleanse');ledger('Giải Nguyền tại Suối: Thanh tẩy '+d.name+' khỏi túi!','good');addLog('Thanh tẩy Vật Nguyền '+d.name+'!','good');hideModal();toast('Đã thanh tẩy '+d.name+'!');completeNode();
}
function upgradePreviewText(it){
 const q=ACTIVE[it.id];
 if(q){
  const parts=[];
  if(q.damage)parts.push('ST +'+Math.max(3,Math.round(q.damage*.25)));
  if(q.shield)parts.push('Khiên +'+Math.max(3,Math.round(q.shield*.25)));
  if(q.heal)parts.push('Hồi +'+Math.max(4,Math.round(q.heal*.25)));
  if(!parts.length){
   if(!q.once&&q.cd>1)parts.push('Hồi chiêu −1s');
   else if(q.energy)parts.push('Tụ khí +1');
   else if(q.burn)parts.push('Đốt +2s');
   else if(q.enemyPoison)parts.push('Độc +2');
  }
  return parts.join(' · ')||'Tăng cường kỹ năng';
 }
 const st=itemDef(it.id).stats||{},parts=[];
 if(st.atk)parts.push('Công +'+Math.max(2,Math.round(st.atk*.25)));
 if(st.def)parts.push('Thủ +'+Math.max(2,Math.round(st.def*.25)));
 if(st.hp)parts.push('HP +'+Math.max(8,Math.round(st.hp*.25)));
 if(st.qi)parts.push('Khí +'+Math.max(2,Math.round(st.qi*.25)));
 if(st.crit)parts.push('Bạo +'+Math.round(Math.max(.03,st.crit*.25)*100)+'%');
 if(st.burst)parts.push('Kích phát +'+Math.max(2,Math.round(st.burst*.25))+'%');
 if(st.heal)parts.push('Dưỡng dược +'+Math.max(2,Math.round(st.heal*.25)));
 return parts.join(' · ')||'Tăng chỉ số +25%';
}
function openRestUpgradePicker(){
 const r=current();if(!r||r.phase!=='rest'||state.pending)return;
 const list=upgradableBagItems(r);
 if(!list.length){toast('Tất cả trang bị trong túi đều đã đạt cấp +1.');return;}
 showModal('🔥 Rèn Nâng Cấp (+1) tại Lửa Trại',
  '<p class="subcopy" style="margin-top:0">Chọn 1 trang bị trong túi để tôi luyện vĩnh viễn lên cấp <b>+1</b>.</p><div class="rest-upgrade-grid">'+
  list.map(it=>{const d=itemDef(it.id);return `<button class="choice-card upgrade-pick-card" data-upgrade-uid="${it.uid}"><img src="${itemArt(d.id)}" alt=""><span><b>${esc(d.name)} <em class="up-plus">+1</em></b><small>${esc(upgradePreviewText(it))}</small></span></button>`;}).join('')+
  '</div>',[{label:'Quay lại'}]);
 $('modal-body').querySelectorAll('[data-upgrade-uid]').forEach(b=>b.onclick=()=>upgradeItemAtRest(b.dataset.upgradeUid));
}
function upgradeItemAtRest(uid){
 const r=current();if(!r||r.phase!=='rest'||state.pending)return;
 const it=r.items.find(x=>x.uid===uid);
 if(!it||it.upgraded)return;
 it.upgraded=true;
 const d=itemDef(it.id);
 playCue('forge');
 ledger('Lửa trại Rèn Nâng Cấp: '+d.name+' +1 ('+upgradePreviewText(it)+')!','good');
 addLog('Rèn nâng cấp '+d.name+' lên +1!','good');
 hideModal();
 toast('Đã rèn '+d.name+' +1!');
 completeNode();
}
function restChoice(kind){resetReserveCredit();if(current().phase!=='rest'||!['heal','stone','upgrade','cleanse'].includes(kind)||state.pending)return;if(kind==='upgrade'){openRestUpgradePicker();return;}if(kind==='cleanse'){openRestCleansePicker();return;}if(kind==='heal'){unlockHero('alchemy','Nghỉ bên suối');const restPct=Math.max(.15,.35+.08*metaLv('rested')-((current().ascension||0)>=7?.10:0));current().hp=Math.min(stats().hpMax,current().hp+Math.round(stats().hpMax*restPct));addLog('Nghỉ bên suối, máu được hồi phục.','good');}else{if(current().gold<6){toast('Không đủ 6 đồng.');return;}current().gold-=6;current().report.spent+=6;ledger('Dẫn thể lực tại Suối · -6 đồng.','good');cultivate(1);current().hp=Math.min(stats().hpMax,current().hp+20);addLog('Dùng đồng dẫn thể lực vào kinh mạch.','good');}completeNode();}
function discardSelected(){resetReserveCredit();if(['battle','defeat','victory'].includes(current().phase)){toast('Không thể thay đổi hành trang lúc này.');return;}if(!state.selected)return;const r=current(),items=r.items.some(x=>x.uid===state.selected)?r.items:reserveItems(r),idx=items.findIndex(x=>x.uid===state.selected);if(idx<0)return;const d=itemDef(items[idx].id);if(d.curse){toast('Vật Nguyền không thể tự bán! Hãy Giải nguyền tại Suối hoặc Chợ.');return;}const price=items===r.items?itemSale(items[idx]):salePrice(items[idx].id);items.splice(idx,1);current().gold+=price;ledger('Bán '+d.name+' · +'+price+' đồng.','good');current().hp=Math.min(current().hp,stats().hpMax);state.selected=null;save();render();toast(`Đã tháo ${d.name}, thu ${price} đồng.`);}
function rotateItem(){if(['battle','defeat','victory'].includes(current().phase)){toast('Không thể thay đổi hành trang khi đang giao chiến.');return;}let item=state.pending||selectedGear();if(!item){toast('Chọn hoặc cầm một vật phẩm trước.');return;}const old=item.rot;item.rot=(item.rot+1)%4;if(!state.pending&&current().items.includes(item)&&!canPlace(item,item.x,item.y)){const pos=firstFit(item);if(pos){item.x=pos.x;item.y=pos.y;}else{item.rot=old;toast('Không có vị trí phù hợp để xoay.');return;}}playCue('rotate');render();save();}
function bagItemPriority(it,items,owner){
 const d=itemDef(it.id),q=ACTIVE[it.id],st=d.stats||{},area=shapeOf(it).length;
 let v=area*1.15+(st.atk||0)*1.05+(st.def||0)*1.25+(st.hp||0)*.07+(st.qi||0)*.7+(st.crit||0)*18+(st.burst||0)*.3+(st.heal||0)*.25;
 if(q)v+=((q.damage||0)*.9+(q.heal||0)*.65+(q.shield||0)*.4+(q.energy||0)*.55+(q.stun?3:0)+(q.burn?2:0))/(q.cd||1)*2;
 for(const other of items){if(other.uid===it.uid)continue;const a=itemDef(other.id);if((d.cat==='sword'&&['sword','scroll','talisman'].includes(a.cat))||(d.cat==='pill'&&a.cat==='cauldron')||(d.cat==='jade'&&a.cat==='formation')||(d.element&&d.element===a.element))v+=1.8;}
 return v;
}
function layoutIsValid(items,w=bagW(),h=bagH(),mask=current()?.bagMask){
 const placed=[];for(const it of items){if(!canPlace(it,it.x,it.y,placed,it.uid,w,h,mask))return false;placed.push(it);}return true;
}
function optimizeBagLayout(items,owner=current(),w=bagW(),h=bagH()){
 // Prefer complete free rows, then unbroken space in the last used row.
 const extent=xs=>xs.reduce((m,it)=>shapeOf(it).reduce((v,[x,y])=>Math.max(v,(it.y+y)*w+it.x+x+1),m),0);
 if(items.reduce((n,i)=>n+shapeOf(i).length,0)>(owner.bagMask?capacity(owner):w*h))return {complete:false};
 const base=layoutIsValid(items,w,h)?extent(items):Infinity;
 let best=base,output=Number.isFinite(base)?items:null;
 const options=items.map((item,i)=>{
  const seen=new Set(),moves=[];
  for(let turn=0;turn<4;turn++){
   const rot=(item.rot+turn)%4,shape=shapeOf({...item,rot}),key=shape.map(p=>p.join(',')).sort().join(';');
   if(seen.has(key))continue;seen.add(key);
   const d=dimsOf(shape);
   for(let y=0;y<=h-d.h;y++)for(let x=0;x<=w-d.w;x++){
    const cells=shape.map(([dx,dy])=>(y+dy)*w+x+dx);
    if(owner.bagMask&&cells.some(i=>owner.bagMask[i]==='0'))continue;
    moves.push({x,y,rot,cells,end:Math.max(...cells)+1});
   }
  }
  return {i,size:shapeOf(item).length,moves:moves.sort((a,b)=>a.end-b.end)};
 }).sort((a,b)=>b.size-a.size||a.moves.length-b.moves.length);
 const occupied=new Uint8Array(w*h),trial=[];
 const lower=options.reduce((sum,v)=>sum+v.size,0);
 let budget=45000;
 function fit(k,end){
  if(k===options.length){best=end;output=trial.slice();return;}
  const {i,moves}=options[k];
  for(const m of moves){
   if(--budget<0||best===lower||m.end>=best||end>=best)return;
   if(m.cells.some(c=>occupied[c]))continue;
   for(const c of m.cells)occupied[c]=1;
   trial[i]={...items[i],x:m.x,y:m.y,rot:m.rot};
   fit(k+1,Math.max(end,m.end));
   for(const c of m.cells)occupied[c]=0;
   if(options[k].size===1)return;
  }
 }
 fit(0,0);
 return output&&layoutIsValid(output,w,h)?{complete:true,items:output,improvement:base-best}:{complete:false};
}

function autoPack(){
 if(['battle','defeat','victory'].includes(current().phase)){toast('Không thể thay đổi hành trang khi đang giao chiến.');return;}
 const pending=state.pending,source=state.pendingSource;
 const sourceItems=pending?[...current().items,pending]:current().items;
 const result=optimizeBagLayout(sourceItems,current(),bagW(),bagH());
 if(!result||!result.complete||result.items.length!==sourceItems.length){toast(pending?'Không đủ chỗ để xếp món mới; vật phẩm vẫn đang được giữ.':'Không tìm được bố cục hợp lệ; giữ nguyên hành trang.');return;}
 if(!pending&&result.improvement<=0){toast('Bố cục hiện tại đã tốt; không cần xếp lại.');return;}
 const run=current(),phase=run.phase;
 const before=fusionLinks(run.items),after=fusionLinks(result.items);
 const signature=xs=>xs.map(l=>[l.a.uid,l.b.uid].sort().join(':')).sort().join('|');
 function apply(){
 if(run!==current()||phase!==run.phase||pending!==state.pending)return;
 current().items=result.items.map(it=>({...it}));
 if(pending){if(source?.type==='shop')ledger('Mua '+itemDef(pending.id).name+' · -'+source.price+' đồng.','good');state.pending=null;state.pendingSource=null;state.selected=null;if(['reward','treasure','event'].includes(source?.type)){resolveReward();return;}save();render();toast('Đã đặt món mới vào túi.');return;}
 state.selected=null;save();render();playCue('click');toast('Đã dồn gọn hành trang.');
 }
 const changes=result.items.flatMap(next=>{
  const old=run.items.find(i=>i.uid===next.uid),from=old?pocketEffect(run,old):'',to=pocketEffect(run,next);
  return from===to?[]:[esc(itemDef(next.id).name)+' · '+(from||'Không có')+' → '+(to||'Không có')];
 });
 if(!changes.length&&signature(before)===signature(after)){apply();return;}
 const list=xs=>xs.length?xs.map(l=>esc(itemDef(l.a.id).name)+' + '+esc(itemDef(l.b.id).name)+' → <b>'+esc(resultName(l.recipeIndex))+'</b>').join('<br>'):'Không có cặp ghép';
 showModal('Xem trước khi tự xếp',(changes.length?'<p>Hiệu ứng túi thay đổi</p>'+changes.join('<br>'):'')+'<p>Ghép hiện tại</p>'+list(before)+'<p>Sau khi xếp</p>'+list(after)+'<p>Cặp mới sẽ tự ghép khi thắng trận nếu đủ chỗ.</p>',[{label:'Giữ nguyên',secondary:true},{label:'Xếp lại',onClick:apply}]);
}
function rerollRewards(){const r=current();if(!['reward','treasure'].includes(r.phase)||state.pending)return;if((r.rerollsLeft||0)<=0){toast('Hết lượt Đổi vận ở tầng này.');return;}r.rerollsLeft--;r.rewardOptions=rollRewards();ledger('Dùng Đổi vận đổi 3 vật phẩm mới.','good');playCue('cast');save();render();toast('Đã đổi 3 vật phẩm mới!');}
function upgrade(id,fromModal=false){if(current()?.phase==='battle'){toast('Không thể nâng cấp khi đang giao chiến.');return;}syncMeta();const s=skillDef(id);if(!s)return;const lv=metaLv(id);if(lv>=s.max){toast('Kỹ năng này đã đạt cấp tối đa.');return;}if(!skillReqMet(id)){toast('Chưa mở khóa điều kiện nhánh trước.');return;}const cost=upgradeCost(id);if(state.meta.dao<cost){toast('Chưa đủ Điểm tài.');return;}state.meta.dao-=cost;state.meta.skills[id]=lv+1;syncMeta();if(id==='hp'&&current()&&!['defeat','victory'].includes(current().phase))current().hp=Math.min(stats().hpMax,current().hp+9);if(id==='reroll'&&current()&&!['defeat','victory'].includes(current().phase))current().rerollsLeft=(current().rerollsLeft||0)+1;playCue('forge');save();render();toast('Đã lĩnh ngộ '+s.name+' (Cấp '+(lv+1)+'/'+s.max+')!');if(fromModal)openSkillTree();}
function openSkillTree(){syncMeta();const totalLv=SKILL_TREE.reduce((n,s)=>n+metaLv(s.id),0),totalMax=SKILL_TREE.reduce((n,s)=>n+s.max,0);const html=`<div class="skill-tree-header"><div><b>Điểm tài hiện có: ${state.meta.dao} ✧</b><small style="display:block;color:#a8b8a7">Kỷ lục hành trình: Hồi ${state.meta.maxFloor} · Đã lĩnh ngộ ${totalLv}/${totalMax} cấp</small></div>${state.meta.lastHeirloom?`<small style="color:#d8c18b">Truyền thừa chờ kế thừa: ${esc(itemDef(state.meta.lastHeirloom).name)}</small>`:''}</div><div class="skill-branches">${SKILL_BRANCHES.map(br=>`<div class="skill-branch"><h4>${esc(br.name)}</h4><div class="skill-grid">${SKILL_TREE.filter(s=>s.branch===br.id).map(s=>{const lv=metaLv(s.id),maxed=lv>=s.max,reqOk=skillReqMet(s.id),cost=upgradeCost(s.id),canBuy=!maxed&&reqOk&&state.meta.dao>=cost&&current()?.phase!=='battle';const reqText=!reqOk?`Cần ${skillDef(s.req.id).name} Cấp ${s.req.lv}`:maxed?'Bậc cao nhất':'';return `<div class="skill-node ${maxed?'maxed':!reqOk?'locked':''}"><div class="skill-node-top"><b>${esc(s.name)}</b><span class="upgrade-lv">${lv}/${s.max}</span></div><p>${esc(s.desc)}</p><div class="skill-node-foot"><span class="skill-req">${esc(reqText)}</span><button class="skill-buy-btn" data-tree-buy="${s.id}" ${canBuy?'':'disabled'}>${maxed?'Tối đa':cost+' điểm'}</button></div></div>`;}).join('')}</div></div>`).join('')}</div>`;showModal('Sân võ · Cây Kỹ Năng',html,[{label:'Đóng'}]);$('modal-body').querySelectorAll('[data-tree-buy]').forEach(b=>b.onclick=()=>upgrade(b.dataset.treeBuy,true));}
function typeIcon(type){return NODE_ICONS[type]||'?';}
function drawMap(){
 const host=$('world-map'),r=current();
 if(!host||!r)return;host.dataset.land=landStory(r).art;host.dataset.longRoute=String(longRoute(r));
 const signature=JSON.stringify([r.journey,r.region,trail(r)?.name,r.currentNode,r.phase,r.selectedNode,r.visited,r.completed,r.nodes.map(n=>[n.id,n.type,n.enemyIndex,n.aspect]),r.rivals.map(a=>[a.id,a.node,a.alive]),r.claims,r.mapDuel,r.mapForesight]);if(host.dataset.signature===signature)return;host.dataset.signature=signature;
 const oldMarkers=new Map([...host.querySelectorAll('.player-marker,.rival-marker')].map(el=>[el.dataset.rival??'player',{left:el.style.left,top:el.style.top}]));
 const selected=r.selectedNode!==undefined&&r.selectedNode!==null?nodeById(r.selectedNode):null;
 const future=selected&&availableNode(selected)?aheadOf(selected.id,r):new Set();
 const paths=edges().map(([a,b])=>{
   const A=mapPos(a,r),B=mapPos(b,r);
   const done=r.visited.some((id,i)=>id===a&&r.visited[i+1]===b);
   const reachable=(a===r.currentNode&&availableNode(nodeById(b)))||(b===r.currentNode&&availableNode(nodeById(a)));
   const dx=B[0]-A[0],dy=B[1]-A[1];
   const bend=Math.max(-34,Math.min(34,dx*.08));
   const mx=(A[0]+B[0])/2+bend,my=(A[1]+B[1])/2-(dy*.08);
   return `<path class="map-path-shadow" d="M${A[0]} ${A[1]} Q${mx} ${my} ${B[0]} ${B[1]}"/><path class="map-path ${done?'path-done':''} ${reachable?'path-open':''} ${future.has(a)?'path-future':''}" d="M${A[0]} ${A[1]} Q${mx} ${my} ${B[0]} ${B[1]}"/>`;
 }).join('');
 const nodes=r.nodes.map(n=>{
   const [x,y]=mapPos(n.id,r),avail=availableNode(n),done=n.completed,cur=n.id===r.currentNode,sel=selected&&selected.id===n.id;
   const cls=[avail?'available':'',done?'done':'',cur?'current':'',!avail&&!done&&!cur?'locked':'',n.type==='boss'?'boss':'',sel?'selected':''].join(' ');
   const landmarkSrc=nodeVisual(n);
   const encounter=isCombatNode(n)?enemyBaseFor(n):null;
   return `<button class="map-node ${cls}" data-node="${n.id}" style="left:${x/10}%;top:${y/10}%" aria-label="${esc(n.label)} · ${esc(encounterLabel(n)+(encounter?' · '+encounter.name:''))}" title="${esc(n.label)} · ${esc(encounterLabel(n)+(encounter?' · '+encounter.name:''))}">
     <span class="node-art"><img src="${landmarkSrc}" alt="" draggable="false" loading="eager"></span>
     <span class="node-pin pin-${n.type}">${encounter?.art==='cultist'?'TU':({battle:'Y',elite:'E',boss:'B',treasure:'R',merchant:'CH',event:'?',rest:'H',start:'Đ'}[n.type]||'?')}</span>
     <span class="node-label">${esc(n.label)}</span>
     ${done?'<span class="node-check">✓</span>':(r.mapForesight&&!cur?`<span class="node-foresight">👁 ${esc(encounter?encounter.name:(NODE_NAMES[n.type]||n.type))}</span>`:'')}
   </button>`;
 }).join('');
 const [px,py]=mapPos(r.currentNode,r);
 const playerX=Math.max(4,Math.min(96,px/10-5.1));
 const playerY=Math.max(7,Math.min(91,py/10+4.4));
 host.innerHTML=`<svg class="map-route-layer" viewBox="0 0 1000 1000" preserveAspectRatio="none" aria-hidden="true">${paths}</svg>${nodes}<div class="player-marker" style="left:${playerX}%;top:${playerY}%"><img src="Assets/mc/MapSprites/mc-map-${String(sectFor(current().sectId).art).padStart(2,'0')}.webp" alt="Nhân vật của bạn" draggable="false"><span>NGƯỜI CHƠI</span></div>`;

 host.querySelectorAll('[data-node]').forEach(el=>el.addEventListener('click',()=>chooseNode(Number(el.dataset.node))));
 for(const el of host.querySelectorAll('.player-marker,.rival-marker')){const old=oldMarkers.get(el.dataset.rival??'player');if(old&&(old.left!==el.style.left||old.top!==el.style.top)&&!matchMedia('(prefers-reduced-motion: reduce)').matches){el.animate([{left:old.left,top:old.top},{left:el.style.left,top:el.style.top}],{duration:620,easing:'ease-in-out'});}}

 const open=r.nodes.filter(availableNode).length;
 $('map-hint-text').textContent=r.phase==='map'?`${open} lối đi đang mở. Chọn một địa điểm trên bản đồ để xem cơ hội, mức nguy hiểm và phần thưởng.`:'Đang xử lý cơ hội tại địa điểm đã chọn.';
}
function shapeClipPolygon(shape,dim){
 if(shape.length===dim.w*dim.h)return 'none';
 const cells=new Set(shape.map(([x,y])=>`${x},${y}`)),edges=[];
 for(const [x,y] of shape){
  if(!cells.has(`${x},${y-1}`))edges.push([[x,y],[x+1,y]]);
  if(!cells.has(`${x+1},${y}`))edges.push([[x+1,y],[x+1,y+1]]);
  if(!cells.has(`${x},${y+1}`))edges.push([[x+1,y+1],[x,y+1]]);
  if(!cells.has(`${x-1},${y}`))edges.push([[x,y+1],[x,y]]);
 }
 if(!edges.length)return 'none';
 const first=edges.shift(),pts=[first[0],first[1]];let guard=0;
 while(edges.length&&guard++<shape.length*8){
  const last=pts[pts.length-1],idx=edges.findIndex(e=>e[0][0]===last[0]&&e[0][1]===last[1]);
  if(idx<0)break;pts.push(edges.splice(idx,1)[0][1]);
 }
 if(pts.length>2&&pts[0][0]===pts[pts.length-1][0]&&pts[0][1]===pts[pts.length-1][1])pts.pop();
 return `polygon(${pts.map(([x,y])=>`${(x/dim.w*100).toFixed(2)}% ${(y/dim.h*100).toFixed(2)}%`).join(',')})`;
}
function imageOrFallback(id){const src=itemImage(id);const filter=itemImageStyle(id);return src?`<img src="${src}" alt="${esc(itemDef(id).name)}" draggable="false"${filter}>`:`<span class="fallback-icon">${itemDef(id).icon}</span>`;}
function artRect(shape,dim){const occupiedCells=new Set(shape.map(p=>p.join(',')));let best={x:0,y:0,w:1,h:1,score:-1};for(let y=0;y<dim.h;y++)for(let x=0;x<dim.w;x++)for(let h=1;h<=dim.h-y;h++)for(let w=1;w<=dim.w-x;w++){let ok=true;for(let dy=0;dy<h&&ok;dy++)for(let dx=0;dx<w;dx++)if(!occupiedCells.has([x+dx,y+dy].join(','))){ok=false;break;}const score=w*h-.015*(Math.abs(x+w/2-dim.w/2)+Math.abs(y+h/2-dim.h/2));if(ok&&score>best.score)best={x,y,w,h,score};}return best;}
function bagArtMarkup(it,shape,dim,cell,gap){
 const src=itemImage(it.id),d=itemDef(it.id),a=artRect(shape,dim),w=a.w*cell+(a.w-1)*gap,h=a.h*cell+(a.h-1)*gap;
 const angle=((it.rot||0)%4)*90,swap=angle%180!==0,pad=Math.max(2,cell*.055);
 const imgStyle=`position:absolute;object-fit:contain;inset:auto;left:50%;top:50%;width:${Math.max(1,(swap?h:w)-pad*2)}px;height:${Math.max(1,(swap?w:h)-pad*2)}px;transform:translate(-50%,-50%) rotate(${angle}deg);${ITEM_FILTERS[it.id]?'filter:'+ITEM_FILTERS[it.id]+';':''}`;
 const content=src?`<img src="${src}" alt="${esc(d.name)}" draggable="false" style="${imgStyle}">`:`<span class="fallback-icon">${d.icon}</span>`;
 return `<div class="bag-item-art art-contained" style="inset:auto;left:${a.x*(cell+gap)}px;top:${a.y*(cell+gap)}px;width:${w}px;height:${h}px">${content}</div>`;
}
function energyBudget(items=current()?.items||[],owner=current()){
 const player=owner===current(),sid=sectFor(owner?.sectId||owner?.sect||owner?.kind).id;
 const st=player?stats():buildStats(items,0,0,sid,0);
 const skills=items.map(it=>linkedSkill(it,items,owner,st)).filter(Boolean);
 const natural=1+Math.floor(st.qi/12)+(player?filledCount(owner,2)/3:0);
 const gen=skills.filter(q=>!q.once).reduce((n,q)=>n+(q.energy||0)/Math.max(1,q.cd||1),0);
 const demand=skills.filter(q=>!q.once).reduce((n,q)=>n+(q.cost||0)/Math.max(1,q.cd||1),0);
 const supply=natural+gen;
 return {supply,demand,natural,gen,ratio:demand>0?supply/demand:99};
}
function renderBag(){const grid=$('bag-grid'),r=current();if(!r)return;$('placement-preview').hidden=true;renderProgress();grid.innerHTML='';grid.style.setProperty('--cols',bagW());grid.style.setProperty('--rows',bagH());grid.setAttribute('aria-label',`túi hành trang ${bagW()} × ${bagH()}`);const wrap=grid.parentElement;const gapPx=parseFloat(getComputedStyle(grid).columnGap)||4;const box=getComputedStyle(wrap),gs=getComputedStyle(grid);
 const inset=(st,a,b)=>parseFloat(st[a])+parseFloat(st[b]);
 const rawW=(wrap.clientWidth||380)-inset(box,'paddingLeft','paddingRight')-inset(gs,'paddingLeft','paddingRight')-inset(gs,'borderLeftWidth','borderRightWidth');
 const rawH=(wrap.clientHeight||320)-inset(box,'paddingTop','paddingBottom')-inset(gs,'paddingTop','paddingBottom')-inset(gs,'borderTopWidth','borderBottomWidth');const cellW=Math.floor((rawW-(bagW()-1)*gapPx)/bagW());const cellH=Math.floor((rawH-(bagH()-1)*gapPx)/bagH());grid.style.setProperty('--cell',Math.max(22,Math.min(62,cellW,cellH))+'px');$('bag-usage').textContent=`Đã dùng ${r.items.reduce((n,i)=>n+shapeOf(i).length,0)} / ${capacity()} ô · ${r.items.length} vật phẩm`;const eb=$('energy-budget');if(eb){eb.title='Ước tính mỗi giây theo hồi chiêu, bỏ qua vật phẩm dùng một lần.';const b=energyBudget(r.items,r),st=b.demand===0?'Không tốn khí':b.supply>=b.demand*1.05?'Đủ thể lực':b.supply>=b.demand*.82?'Vừa sát ngưỡng':'Thiếu thể lực!';eb.className='energy-budget'+(b.demand>0&&b.supply<b.demand*.82?' deficit':b.demand>0&&b.supply<b.demand*1.05?' tight':'');eb.innerHTML=`<span><b>Hồi ${b.supply.toFixed(1)}/s</b> · <b>Tiêu ${b.demand.toFixed(1)}/s</b></span><b>${st}</b>`;}for(let y=0;y<bagH();y++)for(let x=0;x<bagW();x++){const c=document.createElement('div');const patch=r.bagMask?.[y*9+x],pocket=pocketAt(r,y*9+x);c.className='bag-cell'+(patch==='0'?' pocket-void':patch&&patch!=='1'?' pocket-added':'');if(pocket){c.style.cssText=pocketStyle(pocket,y*9+x);c.classList.add('typed-cell');c.title=POCKETS[pocket.kind].name+' · '+POCKETS[pocket.kind].desc;}if(patch==='0')c.title='Ô chưa mở · Ghép khung tại Chợ';c.dataset.x=x;c.dataset.y=y;grid.appendChild(c);}const cellRect=grid.querySelector('.bag-cell').getBoundingClientRect(),gridRect=grid.getBoundingClientRect(),originX=cellRect.left-gridRect.left-grid.clientLeft,originY=cellRect.top-gridRect.top-grid.clientTop,cs=cellRect.width,gap=parseFloat(getComputedStyle(grid).columnGap)||4;const selectedItem=r.items.find(i=>i.uid===state.selected),fLinks=fusionLinks(r.items),fUids=new Set(fLinks.flatMap(l=>[l.a.uid,l.b.uid]));for(const it of r.items){const d=itemDef(it.id),sh=shapeOf(it),dm=dimsOf(sh),el=document.createElement('div');const isPartner=selectedItem&&selectedItem.uid!==it.uid&&(fLinks.some(l=>(l.a.uid===selectedItem.uid&&l.b.uid===it.uid)||(l.b.uid===selectedItem.uid&&l.a.uid===it.uid))||(adjacent(selectedItem,it)&&(ACTIVE[selectedItem.id]?.haste&&ACTIVE[it.id]||ACTIVE[it.id]?.haste&&ACTIVE[selectedItem.id])));el.className=`bag-item rarity-${d.rarity}${state.selected===it.uid?' selected':''}${fUids.has(it.uid)?' fusion-ready':''}${it.lockFuse?' fuse-locked':''}${it.blessed?' blessed-item':''}${it.upgraded?' upgraded-item':''}${d.curse?' curse-item':''}${isPartner?' resonant-neighbor':''}`;el.dataset.uid=it.uid;if(pocketEffect(r,it)){el.classList.add('has-pocket');el.style.setProperty('--pocket',POCKETS[itemPocket(r,it).kind].color);}el.style.left=`${originX+it.x*(cs+gap)}px`;el.style.top=`${originY+it.y*(cs+gap)}px`;el.style.width=`${dm.w*cs+(dm.w-1)*gap}px`;el.style.height=`${dm.h*cs+(dm.h-1)*gap}px`;el.style.gridTemplateColumns=`repeat(${dm.w},1fr)`;el.style.gridTemplateRows=`repeat(${dm.h},1fr)`;el.style.setProperty('--tone',d.tone);sh.forEach(([sx,sy])=>{const b=document.createElement('div');b.className='shape-cell';b.style.gridColumn=String(sx+1);b.style.gridRow=String(sy+1);el.appendChild(b);});el.insertAdjacentHTML('beforeend',bagArtMarkup(it,sh,dm,cs,gap)+'<i class="rarity-mark"></i>'+(it.upgraded?'<span class="upgrade-badge" title="Đã rèn nâng cấp +1">+1</span>':'')+(it.enchant&&ENCHANTS[it.enchant]?`<span class="enchant-badge" title="${ENCHANTS[it.enchant].name}: ${ENCHANTS[it.enchant].desc}">${ENCHANTS[it.enchant].icon}</span>`:'')+(it.lockFuse?'<span class="lock-badge" title="Đã khóa ghép đồ">🔒</span>':''));el.title=`${d.name}${it.upgraded?' +1':''} · ${pocketInfo(r,it)}${d.desc}`;grid.appendChild(el);}
drawRecipes(grid,r,selectedItem,fLinks,originX,originY,cs,gap);if(r.phase!=='battle')paintDirection(grid,selectedItem,r.items);renderReserve();
for(const c of grid.querySelectorAll('.bag-cell')){c.addEventListener('click',()=>{if(state.suppressClick){state.suppressClick=false;return;}const x=Number(c.dataset.x),y=Number(c.dataset.y);if(['battle','defeat','victory'].includes(r.phase))return;if(state.pending){placePending(x,y);}else if(state.selected){if(reserveItems(r).some(i=>i.uid===state.selected)){equipReserve(state.selected,x,y);return;}const it=r.items.find(i=>i.uid===state.selected);if(it&&canPlace(it,x,y,r.items,it.uid)){it.x=x;it.y=y;save();render();toast('Đã đổi vị trí vật phẩm.');}else toast('Không đủ chỗ tại vị trí này.');}});}}
function drawRecipes(grid,r,sel,links,ox,oy,size,gap){
 const paths=[],busy=new Set(links.flatMap(l=>[l.a,l.b]));
 const pairs=links.slice();
 for(const a of r.items)for(const b of r.items){
 if(a===b||a.lockFuse||b.lockFuse||busy.has(a)||busy.has(b)||sel&&a!==sel&&b!==sel)continue;
 if(RECIPES.some(q=>q[0]===a.id&&q[1]===b.id)){pairs.push({a,b});if(a!==sel)busy.add(a);if(b!==sel)busy.add(b)}
 }
 const point=o=>{const d=dimsOf(shapeOf(o));return [ox+(o.x+d.w/2)*(size+gap)-gap/2,oy+(o.y+d.h/2)*(size+gap)-gap/2]};
 for(const {a,b,recipeIndex} of pairs){
 const [x,y]=point(a),[u,v]=point(b),ready=recipeIndex!=null;
 paths.push(`<g stroke="${ready?'#86ffd3':'#ffe09a'}" stroke-width="3" fill="#221709"><path d="M${x} ${y}L${u} ${v}" stroke-dasharray="${ready?'none':'5 4'}"/><circle cx="${x}" cy="${y}" r="4"/><circle cx="${u}" cy="${v}" r="4"/></g>`);
 }
 if(paths.length&&r.phase!=='battle')grid.insertAdjacentHTML('beforeend',`<svg aria-hidden="true" class="craft-lines">${paths.join('')}</svg>`);
 $('forge-btn').textContent=`Công thức ${state.meta.knownRecipes?.length||0}/${RECIPES.length}`;
 const tip=$('craft-tip');if(tip)tip.textContent=sel?.lockFuse?'Đang khóa ghép · Chọn Mở khóa ghép để dùng món này':pairs.length?(links.length?'━ '+itemDef(links[0].a.id).name+' + '+itemDef(links[0].b.id).name+' → '+resultName(links[0].recipeIndex)+' · Thắng trận để ghép'+(pairs.length>links.length?'　┄ Vàng · Cần đặt sát cạnh':''):'┄ Kéo '+itemDef(pairs[0].a.id).name+' sát cạnh '+itemDef(pairs[0].b.id).name+' (ngang hoặc dọc)'):'Chọn một món để xem nguyên liệu ghép cùng';
}

function renderItemDetail(){const r=current(),p=state.pending,selected=selectedGear(r),inReserve=!p&&selected&&reserveItems(r).includes(selected),it=p||selected;$('cancel-pending-btn').hidden=!p;$('clear-selection-btn').hidden=!selected;const lbtn=$('lock-fuse-btn');if(lbtn){const inRec=selected&&!inReserve&&RECIPES.some(q=>q[0]===selected.id||q[1]===selected.id);lbtn.hidden=!inRec;lbtn.disabled=!inRec||['battle','defeat','victory'].includes(r.phase);lbtn.textContent=selected?.lockFuse?'Mở khóa ghép':'Khóa ghép';}const selCurse=selected&&itemDef(selected.id)?.curse;$('discard-item-btn').disabled=!selected||selCurse||['battle','defeat','victory'].includes(r.phase);$('discard-item-btn').hidden=!selected;$('discard-item-btn').textContent=selCurse?'Vật Nguyền (Cần Giải nguyền)':selected?'Bán '+itemDef(selected.id).name+' (+'+(inReserve?salePrice(selected.id):itemSale(selected))+' đồng)':'Bán đồ trong túi';$('cancel-pending-btn').textContent=state.pendingSource?.type==='event'?'Bỏ vật phẩm':'Hủy đặt';if(!it){$('item-name').textContent='Sắp xếp hành trang';$('item-desc').textContent='Chạm món đồ rồi chạm ô trống để di chuyển. Cất món chưa dùng xuống kho dự trữ. Hai món viền vàng sẽ tự ghép khi thắng trận.';$('bag-tip').textContent='Chạm chọn đồ, rồi chạm ô trống để chuyển. Tự xếp để dồn chỗ trống. Nhấn R để xoay.';return;}const d=itemDef(it.id),s=inReserve?d.stats:pocketStats(r,it),arr=[];if(s.atk)arr.push(`Công +${s.atk}`);if(s.def)arr.push(`Thủ +${s.def}`);if(s.hp)arr.push(`HP +${s.hp}`);if(s.qi)arr.push(`Khí +${s.qi}`);if(s.heal)arr.push(`${d.cat==='cauldron'?'Dưỡng dược':'Hồi cơ bản'} +${s.heal}`);if(s.burst)arr.push(`Kích phát +${s.burst}%`);if(s.gold)arr.push(`Bán ${itemSale(it)} đồng`);if(s.crit)arr.push(`Bạo +${Math.round(s.crit*100)}%`);const fMatch=fusionLinks(r.items).find(l=>l.a.uid===it.uid||l.b.uid===it.uid);const hints=RECIPES.filter(q=>q[0]===it.id||q[1]===it.id).map(q=>`+${itemDef(q[0]===it.id?q[1]:q[0]).name}→${resultName(RECIPES.indexOf(q))}`);$('item-name').textContent=d.name+(it.upgraded?' +1':'')+(it.enchant&&ENCHANTS[it.enchant]?' · '+ENCHANTS[it.enchant].icon+' '+ENCHANTS[it.enchant].name:'')+(d.rarity==='mythic'?' · BÁU VẬT':'');$('item-desc').textContent=(p?'Đang cầm · ':inReserve?'Dự trữ · Không có hiệu lực. Chạm ô túi để trang bị. ':pocketInfo(r,it))+d.desc+' '+arr.join(' · ')+' — '+skillDescription(it)+(fMatch?' · ✦ Đang chờ ghép đồ sau trận thành '+resultName(fMatch.recipeIndex)+'!':hints.length?' · Công thức: '+hints.join(' | '):'');$('bag-tip').textContent=p?`Đang cầm ${d.name}. Bấm ô đã mở để đặt · Chọn đồ trong túi để bán hoặc kéo đổi chỗ · R xoay đồ đang cầm.`:'Đặt 2 nguyên liệu đúng công thức sát cạnh nhau (viền vàng nhấp nháy) — thắng 1 trận sẽ tự động ghép đồ!';}
function renderSynergy(){const r=current(),s=stats(),fLinks=fusionLinks(r.items),allLinks=fusionLinks(r.items,true);
 $('synergy-total').textContent=`${fLinks.length} cặp chờ ghép đồ`;
 const chips=allLinks.map(l=>{const out=itemDef(l.outId);return `<span class="synergy-chip ${l.locked?'locked-chip':'fusion-chip'}" title="Ô ${l.aPos} ↔ ô ${l.bPos}"><b>${l.locked?'🔒 ':'✦ '}${resultName(l.recipeIndex)}${known(l.recipeIndex)&&out.rarity==='mythic'?' (Báu vật)':''}</b><small>${esc(itemDef(l.a.id).name)} + ${esc(itemDef(l.b.id).name)} · ${l.locked?'Đã khóa ghép (chọn món để mở khóa)':'Thắng 1 trận tự ghép'}</small></span>`;});
 for(const it of r.items){if(!ACTIVE[it.id]?.haste)continue;const cnt=r.items.filter(o=>o.uid!==it.uid&&ACTIVE[o.id]&&adjacent(it,o)).length;if(cnt)chips.push(`<span class="synergy-chip"><b>✦ ${esc(itemDef(it.id).name)} · Thúc tốc ×${cnt}</b><small>Rút ngắn 1s hồi chiêu cho ${cnt} trang bị đặt sát cạnh</small></span>`);}
 for(const p of r.pockets||[]){
  const t=POCKETS[p.kind],names=r.items.filter(i=>itemPocket(r,i)===p&&pocketEffect(r,i)).map(i=>esc(itemDef(i.id).name));
  chips.push(`<span class="synergy-chip" style="border-left:4px solid ${t.color}"><b>${t.name} · ${p.cells.length} ô</b><small>${t.desc} ${p.kind?(names.join(', ')||'Chưa kích hoạt'):''}</small></span>`);
 }
 if(s.burst)chips.push(`<span class="synergy-chip build-bonus"><b>✦ Kích phát kỹ năng +${s.burst}%${s.burstRaw>s.burst?' · đã chạm giới hạn':''}</b><small>Áp dụng cho kỹ năng gây sát thương</small></span>`);
 if(s.heal)chips.push(`<span class="synergy-chip build-bonus"><b>✦ Hồi phục kỹ năng +${s.heal}${s.healRaw>s.heal?' · đã chạm giới hạn':''}</b><small>Áp dụng cho kỹ năng hồi máu</small></span>`);
 $('synergy-list').innerHTML=tactics(r)+(chips.length?chips.join(''):'<span class="no-synergy">Chưa có cặp chờ ghép đồ. Bấm "Công thức" để xem 34 công thức ghép trang bị & Báu vật.</span>');if(activeDrawer==='synergy')refreshDrawerLayout();
}
function renderStats(){const r=current(),s=stats();r.hp=Math.max(0,Math.min(r.hp,s.hpMax));$('journey-label').textContent=`Chuyến ${String(r.journey).padStart(2,'0')}`;$('gold-label').textContent=r.gold;$('dao-label').textContent=state.meta.dao;const ascTag=(r.ascension||0)>0?` · ⚡TK${r.ascension}`:'';$('progress-label').textContent=(r.region<=4?`Hồi ${r.region}/4 · ${Math.max(0,r.completed.length-1)}/${routeLength(r)}`:`∞ T${r.region} · ${Math.max(0,r.completed.length-1)}/${routeLength(r)}`)+ascTag;$('sect-tag').textContent=r.sect;$('cultivator-sect').textContent=sectFor(r.sectId).title||r.sect;const cn=document.querySelector('.cultivator-name');if(cn)cn.textContent=r.sect;const face=document.querySelector('.cultivator-portrait img');const faceSrc=`Assets/mc/face/${sectFor(r.sectId).art}.webp`;if(face&&face.getAttribute('src')!==faceSrc)face.setAttribute('src',faceSrc);const ch=$('room-hero-chibi');const chSrc=`Assets/mc/MapSprites/mc-map-${String(sectFor(r.sectId).art).padStart(2,'0')}.webp`;if(ch&&ch.getAttribute('src')!==chSrc)ch.setAttribute('src',chSrc);$('rank-tag').textContent=RANKS[r.rank].name;$('hp-label').textContent=`${Math.max(0,Math.ceil(r.hp))} / ${s.hpMax}`;$('hp-bar').style.width=`${Math.max(0,Math.min(100,r.hp/s.hpMax*100))}%`;$('qi-label').textContent=r.phase==='battle'&&r.combat?`${r.combat.energy}/${r.combat.energyMax}`:s.qi;$('qi-bar').style.width=`${r.phase==='battle'&&r.combat?r.combat.energy/r.combat.energyMax*100:Math.min(100,s.qi*7)}%`;$('atk-stat').textContent=s.atk;$('def-stat').textContent=s.def;$('crit-stat').textContent=`${Math.round(s.crit*100)}%`;syncMeta();$('dao-points').textContent=state.meta.dao;if($('max-floor-label'))$('max-floor-label').textContent='Kỷ lục T'+state.meta.maxFloor;for(const type of ['atk','hp']){const s=skillDef(type),lv=metaLv(type),cost=upgradeCost(type),btn=$('upgrade-'+type),lvEl=$('upgrade-'+type+'-lv');if(lvEl)lvEl.textContent=lv+'/'+s.max;if(btn){btn.textContent=lv>=s.max?'Tối đa':cost+' điểm';btn.disabled=lv>=s.max||state.meta.dao<cost||r.phase==='battle';}}const mod=floorModDef(r.floorMod),modTag=$('floor-mod-tag');if(modTag){modTag.hidden=!mod;if(mod){modTag.textContent='Thử thách: '+mod.name;modTag.title=mod.desc;}}$('rotate-btn').disabled=['battle','defeat','victory'].includes(r.phase);$('auto-pack-btn').disabled=['battle','defeat','victory'].includes(r.phase);$('realm-title').textContent=regionName(r);$('map-title').textContent='Bản đồ '+regionName(r);$('map-scale').textContent=regionName(r).toUpperCase()+' · ĐỊA ĐỒ CỔ';$('world-map').classList.toggle('inner-map',r.region===2);$('world-map').classList.toggle('abyss-map',r.region>=3);$('realm-subtitle').textContent=`Đang ở ${nodeLabel(r.currentNode)||'vùng đất vô danh'} · ${r.completed.length-1} địa điểm đã thám hiểm · ${difficulty(r).label}.`;}
function rankFor(n){return RANKS[current()?.rank||0].name;}
function renderEnemyArt(enemy){const src=enemy.sprite||enemy.portrait;return src?`<img src="${src}" alt="${esc(enemy.name)}" draggable="false">`:`<div class="enemy-fallback">${enemy.art==='cultist'?'⚔':'♞'}</div>`;}
function inspectRival(id){if(current().phase!=='rival'||current().rivalChoice!==id)return;const a=current().rivals.find(x=>x.id===id);if(!a)return;const st=rivalStats(a);showModal(a.name,`<div class="rival-profile"><img src="${rivalImage(a,'Portraits')}" alt=""><div><b>${'Trang bị'}</b><p>${esc(nodeLabel(a.node))} · ${a.alive?'Đang thám hiểm':'Đã bị loại'}</p><p>HP ${Math.ceil(a.hp)}/${st.hpMax} · Công ${st.atk} · Thủ ${st.def} · ${a.gold} đồng</p></div></div><p>${esc(a.last)}</p><h3>túi hành trang · ${a.items.length} món</h3>${miniBattleBag(a.items,7,6)}<p>${a.items.map(i=>esc(itemDef(i.id).name)).join(' · ')}</p>`,[{label:'Đóng'}]);}
function renderRivals(){}
function combatTags(c,enemy){
 const tags=enemy?
  [[c.enemyShield,'Thuẫn'],[c.burn,'Cháy'],[c.burnStacks,'Tầng lửa'],[c.enemyPoison,'Độc'],[c.enemyFreeze,'Đóng băng'],[c.enemyStun,'Choáng'],[c.rivalBuff,'Tăng công']]:
  [[c.shield,'Thuẫn'],[c.dragonForm?1:0,'Hóa Long'],[c.rage,'Nộ khí'],[c.combo,'Liên kích'],[c.rivalBurn,'Cháy'],[c.poison,'Độc'],[c.heroStun,'Choáng'],[c.buff,'Tăng công']];
 return tags.filter(([v])=>v>0).map(([v,name])=>'<span class="hud-tag'+(enemy?' enemy-tag':'')+'">'+name+' '+Number(v)+'</span>').join('');
}
function skillStrip(c){
 return (c.skills||[]).map(k=>{
  const fired=c.fired?.includes(k.uid),wait=k.waiting&&!fired&&!k.used,remain=Math.max(0,k.next-(c.t||0));
  const status=fired?'Đã dùng':k.used?'Hết':wait?'Thiếu thể lực':remain?remain+'s':k.hold||'Sẵn sàng';
  return '<span class="mini-cd '+(fired?'firing':wait?'no-qi':k.used?'used':'')+'"><img src="'+itemImage(k.id)+'" alt=""'+itemImageStyle(k.id)+'><b>'+esc(itemDef(k.id).name)+'</b><small>'+esc(status)+'</small></span>';
 }).join('');
}
function combatFeedback(c,enemy){
 const v=c.feedback||{},amount=enemy?v.enemyBlock:v.block;
 const tags=[];
 if(amount)tags.push('<span>Chặn '+amount+'</span>');
 if(enemy?v.enemyBreak:v.heroBreak)tags.push('<span class="broken">Vỡ khiên</span>');
 if(!enemy&&v.heal)tags.push('<span class="regen">+'+v.heal+' HP</span>');
 return tags.length?'<div class="hit-notes">'+tags.join('')+'</div>':'';
}
function renderActivity(){const r=current(),host=$('activity-panel'),n=r.activeNode!==null?nodeById(r.activeNode):null;if(r.phase==='map'){const open=r.nodes.filter(availableNode).length;const pick=r.selectedNode!==undefined&&r.selectedNode!==null?nodeById(r.selectedNode):null;if(!pick){host.innerHTML=`<div class="activity-empty"><div class="activity-stamp">✺</div><div><span class="eyebrow">ĐƯỜNG QUA LÀNG</span><h2>Chọn nơi đặt chân tiếp theo</h2><p>${open?`Có ${open} lối đi đang mở. Chạm vào một địa điểm trên bản đồ để xem mức nguy hiểm và cơ hội.`:'Không còn lối đi khả dụng.'}</p></div></div>`;return;}const scene=NODE_SCENES[pick.id]??0;const threat=pick.type==='boss'?'CỰC CAO':pick.type==='elite'?'CAO':pick.type==='battle'?'TRUNG BÌNH':pick.type==='treasure'?'THẤP':pick.type==='merchant'?'AN TOÀN':pick.type==='rest'?'AN TOÀN':'KHÔNG RÕ';const reward=NODE_REWARDS[pick.type]||'Cơ hội chưa rõ';const scenePath=`Assets/Locations/Scenes/scene-${String(scene).padStart(2,'0')}.webp`;const enemy=isCombatNode(pick)?createEnemy(pick):null;const incoming=rivalApproach(pick);const art=enemy?enemy.portrait:pick.type==='merchant'?landScene(r):nodeVisual(pick);const forecast=r.mapForesight?`<p class="foresight-banner">👁 <b>Đã được chỉ đường:</b> ${enemy?`Đối thủ ${esc(enemy.name)} (${enemy.maxHp} HP) · Rơi ~${8+stageOf(pick)*3+(pick.type==='elite'?6:0)} đồng + 1 trang bị / bảo vật`:pick.type==='treasure'?'Rương cổ chứa 3 bảo vật chọn 1':pick.type==='merchant'?'Chợ phiên: có túi chuyên dụng & 4 trang bị':pick.type==='event'?'Kỳ ngộ dọc đường nhiều lựa chọn đánh đổi':'Suối hồi phục 32%+ máu tối đa'}</p>`:'';host.innerHTML=`<div class="map-preview"><div class="map-preview-art ${enemy?(enemy.human?'encounter-portrait encounter-sprite':'encounter-portrait'):pick.type==='merchant'?'':'location-illustration'}" style="background-image:url('${scenePath}')"><img src="${art}" alt="${esc(enemy?.name||encounterLabel(pick))}"><span>${esc(encounterLabel(pick))}</span></div><div class="map-preview-copy"><span class="eyebrow">ĐỊA ĐIỂM ĐƯỢC CHỌN · ${String(pick.id).padStart(2,'0')}</span><h2>${esc(pick.label)}</h2><p>${esc(enemy?enemy.desc:NODE_DESCRIPTIONS[pick.type]||'Một địa điểm chưa rõ lai lịch.')}</p>${enemy?`<div class="encounter-details"><b>Đối thủ tại địa điểm: ${esc(enemy.name)}</b><span>HP ${enemy.maxHp} · Công ${enemy.atk} · Thủ ${enemy.def}</span></div>`:''}<div class="preview-meta"><span>${esc(encounterLabel(pick))}</span><span>NGUY HIỂM: ${threat}</span><span>${pick.visited?'ĐÃ ĐẶT CHÂN':'CHƯA KHÁM PHÁ'}</span></div><p class="preview-reward"><b>CƠ HỘI DỰ KIẾN</b> · ${esc(reward)}</p>${forecast}<p class="route-ahead"><b>Đường tiếp theo:</b> ${edges().filter(([a])=>a===pick.id).map(([,id])=>esc(nodeLabel(id)+" · "+NODE_NAMES[nodeById(id).type])).join(" / ")||"Điểm cuối hành trình"}</p><div class="preview-actions"><button class="activity-btn" id="enter-node-btn">Tiến vào địa điểm →</button><span class="subtle-note">${open} lối đi đang mở · Có thể đổi lựa chọn trên bản đồ</span></div></div></div>`;$('enter-node-btn').addEventListener('click',()=>enterNode(pick.id));return;}
 if(r.phase==='rival'){if(n.type==='boss')r.phase='finalboss';else continueLocation(n);save();render();return;}
 if(r.phase==='claimed'){host.innerHTML=`<div class="activity-content"><span class="eyebrow">CƠ HỘI ĐÃ MẤT</span><h2>Rương đồ đã bị mở</h2><p>Ai đó đã lấy ${esc(itemDef(r.claims[n.id].item).name)} trước ngươi.</p><button class="activity-btn" id="claimed-leave">Tiếp tục hành trình</button></div>`;$('claimed-leave').onclick=completeNode;return;}
 if(r.phase==='prepare'){const e=r.enemy,s=stats();const ratio=r.hp/Math.max(1,s.hpMax);const bgUrl=new URL(locationScene(r,e),document.baseURI).href;host.innerHTML=`<div class="activity-content prep-showcase"><div class="prep-hero-banner" style="background-image:url('${bgUrl}')"><div class="prep-banner-shade"></div><img class="prep-hero-art" src="${e.sprite||e.portrait}" alt="${esc(e.name)}"><div class="prep-hero-copy"><span class="eyebrow">CHUẨN BỊ GIAO CHIẾN · ${esc(n.label.toUpperCase())}</span><h2>${esc(e.name)}</h2><div class="prep-enemy-badges"><span>${esc(e.kind)}</span><span>♥ HP ${e.maxHp}</span><span>⚔ Công ${e.atk}</span><span>🛡 Thủ ${e.def}</span></div><p>${esc(e.desc)}</p></div></div><div class="prep-stats"><span>Máu <b>${Math.ceil(r.hp)} / ${s.hpMax}</b></span><span>Trang bị chủ động <b>${r.items.filter(i=>ACTIVE[i.id]).length}</b></span><span>Chờ ghép đồ <b>${fusionLinks(r.items).length}</b></span></div>${enemyTraitBox(e)}${floorModDef(r.floorMod)?`<div class="floor-mod-banner"><b>Thử thách Hồi ${r.region}: ${esc(floorModDef(r.floorMod).name)}</b>${esc(floorModDef(r.floorMod).desc)}</div>`:''}${ratio<.4?'<p class="rival-forecast">Máu thấp! Cân nhắc bố trí thuốc hoặc khiên.</p>':''}${tactics(r)}${fusionPreview()}<div class="preview-actions prep-cta-row"><button class="activity-btn prep-fight-cta" id="prepare-fight">⚔ Khai chiến ngay</button></div></div>`;$('prepare-fight').onclick=launchBattle;return;}
 if(r.phase==='finalboss'){const e=createEnemy(n);const bgUrl=new URL(locationScene(r,e),document.baseURI).href;host.innerHTML=`<div class="activity-content prep-showcase"><div class="prep-hero-banner boss-banner" style="background-image:url('${bgUrl}')"><div class="prep-banner-shade"></div><img class="prep-hero-art" src="${e.sprite||e.portrait}" alt="${esc(e.name)}"><div class="prep-hero-copy"><span class="eyebrow">ĐÀI GIAO ĐẤU · YÊU VƯƠNG</span><h2>${esc(e.name)}</h2><div class="prep-enemy-badges"><span>${esc(e.kind)}</span><span>♥ HP ${e.maxHp}</span><span>⚔ Công ${e.atk}</span><span>🛡 Thủ ${e.def}</span></div><p>${esc(e.desc)}</p></div></div>${renderBossDialogue(r,e)}${enemyTraitBox(e)}${tactics(r)}${fusionPreview()}<div class="preview-actions prep-cta-row"><button class="activity-btn prep-fight-cta" id="final-boss">⚔ Khai chiến Yêu Vương</button></div></div>`;$('final-boss').onclick=()=>{if(state.pending){toast('Hãy đặt hoặc hủy vật phẩm đang cầm.');return;}launchBattle();};return;}
 if(r.phase==='battle'){const e=r.enemy,s=stats(),c=r.combat||{},heroHpPct=Math.max(0,Math.min(100,r.hp/s.hpMax*100)),enemyHpPct=Math.max(0,Math.min(100,e.hp/e.maxHp*100));const action=r.battleAction||'idle';const actionLabel=r.battleDamageToEnemy>0&&r.battleDamageToHero>0?'HAI BÊN GIAO PHONG':action==='hero-attack'?'XUẤT CHIÊU':action==='enemy-attack'?'ĐỐI THỦ PHẢN KÍCH':'GIAO CHIẾN';const hitEnemy=r.battleDamageToEnemy>0,hitHero=r.battleDamageToHero>0;const heroSkills=skillStrip(c),buffPills=combatTags(c,false),eBuffPills=combatTags(c,true);
 const prevStrip=host.querySelector('.fs-skills-strip'),scroll=prevStrip?.scrollLeft||0;
 const disSet=new Set((c.skills||[]).filter(sk=>(sk.disabledUntil||0)>(c.t||0)).map(sk=>sk.uid));const maxY=surgeRow(c,bagH());const slwSet=e.tactic==='thuong_luong'?new Set(r.items.filter(it=>shapeOf(it).some(([,dy])=>it.y+dy===maxY)).map(it=>it.uid)):new Set();const leftBagOverlay=`<div class="arena-bag-float arena-bag-left"><div class="arena-bag-head"><span>🎒 ${esc(current().sect)}</span><small>${r.items.length} món</small></div>${miniBattleBag(r.items,bagW(),bagH(),c.fired||[],{disabled:disSet,slowed:slwSet})}</div>`;const rightBagOverlay=e.items?`<div class="arena-bag-float arena-bag-right"><div class="arena-bag-head"><span>🎒 ${esc(e.name)}</span><small>${e.items.length} món · Khí ${c.rivalEnergy||0}/12</small></div>${miniBattleBag(e.items,e.bagW||7,e.bagH||6,c.rivalFired||[])}</div>`:`<div class="arena-bag-float arena-bag-right arena-boss-info"><div class="arena-bag-head"><span>${e.boss?'👑 YÊU VƯƠNG':'⚔ YÊU THÚ'}</span><small>${esc(e.kind)}</small></div><div class="arena-boss-mini"><img src="${e.portrait||e.sprite}" alt=""><div><b>${esc(e.name)}</b><p>${esc(e.desc)}</p></div></div>${enemyTraitBox(e)}</div>`;host.innerHTML=`<div class="fs-battle-wrap"><div class="combat-stage fs-combat-stage ${e.boss?'boss-stage':''} ${r.battleShake?'stage-shake':''} action-${action} ${hitEnemy?'hero-strike':''} ${hitHero?'enemy-strike':''} fx-${r.battleFx||'qi'} hero-fx-${r.heroFx||'none'} enemy-fx-${r.enemyFx||'none'}" style="--battle-duration:${1/state.battleSpeed};--arena-bg:url('${new URL(locationScene(r,e),document.baseURI).href}')"><div class="stage-shade"></div>${hitEnemy?`<div class="flying-strike fly-right fly-${r.heroFx||'sword'}"></div>`:''}${hitHero?`<div class="flying-strike fly-left fly-${r.enemyFx||'enemy'}"></div>`:''}<div class="arena-top-grid">${leftBagOverlay}<div class="arena-center-ctrls"><div class="fs-battle-ctrls"><span class="fs-time-pill">⏳ ${r.round}s</span><button class="fs-ctrl-btn ${state.battlePaused?'is-paused':''}" id="battle-pause-btn" title="Tạm dừng / Tiếp tục (Space)">${state.battlePaused?'▶':'⏸'}</button><button class="fs-ctrl-btn" id="battle-speed-btn" title="Đổi tốc độ (S)">×${state.battleSpeed}</button><button class="fs-ctrl-btn" id="battle-open-log-btn">📜 Nhật ký (${r.log.length})</button></div>${enemyIntentBanner(r)}</div>${rightBagOverlay}</div><div class="combatant hero-combatant ${r.hp<=0?'is-fallen':''} ${hitEnemy?'is-attacking':''} ${hitHero?'is-hit':''}"><div class="unit-aura ${c.shield?'has-shield':''}"></div><div class="target-fx hero-target-fx"></div><img class="unit-sprite hero-sprite" src="Assets/mc/MapSprites/mc-map-${String(sectFor(current().sectId).art).padStart(2,'0')}.webp" alt="Nhân vật của bạn" draggable="false"><div class="unit-shadow"></div>${combatFeedback(c,false)}${hitHero?`<span class="damage-number hero-damage ${c.feedback?.enemyCrit?'crit-damage':''}">${c.feedback?.enemyCrit?'Chí mạng ':''}-${r.battleDamageToHero}</span>`:''}</div><div class="combat-center"><div class="versus-seal">VS</div>${r.potionFlash&&Date.now()-r.potionFlash.at<1400?`<div class="potion-flash-banner" style="--pot:${r.potionFlash.color}">${esc(r.potionFlash.text)}</div>`:''}<div class="action-caption" id="battle-action-caption">${esc(r.battleText||actionLabel)}</div><div class="combat-slash"></div><div class="combat-impact"></div><div class="spell-fx"></div></div><div class="combatant enemy-combatant ${e.hp<=0?'is-fallen':''} ${hitHero?'is-attacking':''} ${hitEnemy?'is-hit':''}"><div class="unit-aura enemy-aura ${c.enemyShield?'has-shield':''}"></div><div class="target-fx enemy-target-fx"></div><img class="unit-sprite enemy-sprite" src="${e.sprite||e.portrait}" alt="${esc(e.name)}" draggable="false"><div class="unit-shadow"></div>${combatFeedback(c,true)}${hitEnemy?`<span class="damage-number enemy-damage ${r.battleCrit?'crit-damage':''}">${r.battleCrit?'Chí mạng ':''}-${r.battleDamageToEnemy}</span>`:''}</div><div class="combat-hud"><div class="combat-hp-card hero-hp-card"><div class="combat-hp-head"><b>${esc(current().sect)}</b><span>${Math.ceil(r.hp)} / ${s.hpMax}</span></div><div class="combat-hp-track"><i style="width:${heroHpPct}%"></i></div><small>CÔNG ${s.atk} · THỦ ${s.def} · KHÍ ${c.energy||0}/${c.energyMax||12}</small>${buffPills?`<div class="hud-tag-row">${buffPills}</div>`:''}</div><div class="combat-hud-mid"><span>⚔</span><small>${r.round}s</small></div><div class="combat-hp-card enemy-hp-card"><div class="combat-hp-head"><b>${esc(e.name)}</b><span>${Math.ceil(e.hp)} / ${e.maxHp}</span></div><div class="combat-hp-track enemy-track"><i style="width:${enemyHpPct}%"></i></div><small>CÔNG ${e.atk} · THỦ ${e.def}${e.items?' · KHÍ '+(c.rivalEnergy||0)+'/12':''}</small>${eBuffPills?`<div class="hud-tag-row">${eBuffPills}</div>`:''}</div></div></div><div class="fs-battle-footer">${renderPotionBelt(r)}<div class="fs-skills-strip">${heroSkills||'<span class="subtle-note">Đang đánh đòn cơ bản</span>'}</div></div></div>`;host.querySelector('.fs-skills-strip').scrollLeft=scroll;host.querySelectorAll('[data-use-potion]').forEach(b=>b.onclick=()=>usePotion(Number(b.dataset.usePotion)));if($('battle-pause-btn'))$('battle-pause-btn').addEventListener('click',toggleBattlePause);$('battle-speed-btn').addEventListener('click',toggleBattleSpeed);$('battle-open-log-btn').addEventListener('click',()=>showModal('Diễn biến trận đấu',`<div class="combat-log" style="max-height:55vh">${r.log.map(x=>`<div class="${x.type}">${esc(x.msg)}</div>`).join('')||'<p>Chưa có ghi chép.</p>'}</div>`,[{label:'Đóng'}]));return;}
 if(r.phase==='reward'||r.phase==='treasure'){const isTreasure=r.phase==='treasure';host.innerHTML=`<div class="activity-content"><div class="activity-title-row"><div><span class="eyebrow">${isTreasure?'RƯƠNG CỔ':'CHIẾN LỢI PHẨM'}</span><h2>${isTreasure?'Chọn một bảo vật':'Chọn một cơ hội'}</h2></div><span class="location-type">CHỌN 1 PHẦN THƯỞNG</span></div>${!isTreasure&&r.lastFused?.length?`<div class="fused-banner"><b>✦ Tự động ghép đồ sau trận!</b>${esc(r.lastFused.join(' · '))}</div>`:''}${r.eliteRelicDrop?giftMenu(r):''}<div class="reward-row">${r.rewardOptions.map(id=>rewardCard(id,isTreasure?'data-treasure':'data-reward')).join('')}</div>${!r.eliteRelicDrop?giftMenu(r):''}<div class="preview-actions" style="margin-top:10px">${(r.rerollsLeft||0)>0?`<button class="activity-btn secondary" id="reroll-reward">Đổi vận (${r.rerollsLeft})</button>`:''}${!isTreasure&&r.combat?.totals?`<button class="activity-btn secondary" id="open-combat-report-btn">📊 Chiến báo trận</button>`:''}<button class="activity-btn secondary" id="skip-reward">Bỏ qua vật phẩm</button></div></div>`;host.querySelectorAll('[data-gift]').forEach(b=>b.onclick=()=>takeGift(b.dataset.gift));if($('skip-elite-relic'))$('skip-elite-relic').onclick=skipEliteRelic;$('skip-reward').addEventListener('click',()=>{if(state.pending&&['reward','treasure'].includes(state.pendingSource?.type)){state.pending=null;state.pendingSource=null;}if(state.pending){toast('Hủy vật phẩm đang cầm trước.');return;}resolveReward();});if($('reroll-reward'))$('reroll-reward').onclick=rerollRewards;if($('open-combat-report-btn'))$('open-combat-report-btn').onclick=()=>showModal('Chiến báo trang bị',combatSummary(r),[{label:'Đóng'}]);host.querySelectorAll('[data-reward],[data-treasure]').forEach(btn=>btn.addEventListener('click',()=>isTreasure?pickTreasure(btn.dataset.treasure):pickReward(btn.dataset.reward)));return;}
 if(r.phase==='merchant'){const healCost=shopServiceCost('heal'),refCost=shopServiceCost('refresh'),cleanseCost=shopServiceCost('cleanse'),curseCnt=cursesInBag(r).length;host.innerHTML=`<div class="activity-content"><div class="activity-title-row"><div><span class="eyebrow">CHỢ PHIÊN</span><h2>Quầy hàng bên đường</h2></div><span class="location-type">${r.gold} ĐỒNG</span></div>${capacity(r)<54?`<div class="pocket-stall"><strong>Quầy túi</strong> · ${capacity(r)}/54 ô<small>${state.pending?'Đặt hoặc hủy món đang cầm trước.':'Mỗi túi bán một lần. Đổi hàng chỉ thay vật phẩm.'}</small>${frameRack(r)}</div>`:''}<div class="market-section-head"><h3>Trang bị</h3><span>${r.shop.filter(Boolean).length} món còn bán</span></div><div class="shop-row">${r.shop.map((o,i)=>o?shopCard(o,i):'').join('')||'<p class="subcopy">Đã hết hàng. Bạn có thể đổi hàng hoặc rời chợ.</p>'}</div><div class="shop-services"><button class="activity-btn secondary" id="shop-expand" ${bagOffer().disabled?"disabled":""}>${bagOffer().label}</button><button class="activity-btn secondary" id="shop-heal" ${r.shopHealed||r.gold<healCost||r.hp>=stats().hpMax||state.pending?'disabled':''}>${r.shopHealed?'Đã mua thuốc':'Hồi 30% HP · '+healCost+' đồng'}</button><button class="activity-btn secondary" id="shop-refresh" ${r.shopRefreshed||r.gold<refCost||state.pending?'disabled':''}>${r.shopRefreshed?'Đã đổi hàng':'Đổi hàng · '+refCost+' đồng'}</button>${curseCnt?`<button class="activity-btn secondary shop-cleanse-btn" id="shop-cleanse" ${r.gold<cleanseCost||state.pending?'disabled':''}>✦ Giải Nguyền (${curseCnt}) · ${cleanseCost} đồng</button>`:''}${(()=>{const pot=shopPotionOffer(r),pc=Math.max(4,pot.price-metaLv('shop')),full=(r.potions||[]).length>=3;return `<button class="activity-btn secondary shop-potion-btn" id="shop-potion" ${r.shopPotionBought||full||r.gold<pc||state.pending?'disabled':''} title="${esc(pot.desc)}">${r.shopPotionBought?'Đã mua Thuốc':full?'Thuốc đầy (3/3)':pot.icon+' '+pot.name+' · '+pc+' đồng'}</button>`;})()}<button class="activity-btn secondary shop-reforge-btn" id="shop-reforge" ${r.shopReforged||r.gold<shopServiceCost('reforge')||!shopReforgeCandidates(r).length||state.pending?'disabled':''}>${r.shopReforged?'Đã Đúc lại':'⚒ Đúc lại đồ · '+shopServiceCost('reforge')+' đồng'}</button><button class="activity-btn secondary shop-enchant-btn" id="shop-enchant" ${r.shopEnchanted||r.gold<shopServiceCost('enchant')||!shopEnchantCandidates(r).length||state.pending?'disabled':''}>${r.shopEnchanted?'Đã Khắc Ấn':'✦ Khắc Ấn · '+shopServiceCost('enchant')+' đồng'}</button></div><div style="margin-top:10px"><button class="activity-btn" id="leave-shop">Rời chợ →</button></div></div>`;host.querySelectorAll('[data-shop]').forEach(b=>b.addEventListener('click',()=>buyShop(Number(b.dataset.shop))));host.querySelectorAll('[data-frame]').forEach(b=>b.onclick=()=>expandBag(Number(b.dataset.frame)));$('shop-expand').onclick=expandBag;$('leave-shop').addEventListener('click',leaveMerchant);$('shop-heal').onclick=()=>shopService('heal');$('shop-refresh').onclick=()=>shopService('refresh');if($('shop-cleanse'))$('shop-cleanse').onclick=()=>shopService('cleanse');if($('shop-potion'))$('shop-potion').onclick=()=>shopService('potion');if($('shop-reforge'))$('shop-reforge').onclick=openShopReforgeModal;if($('shop-enchant'))$('shop-enchant').onclick=openShopEnchantModal;return;}
 if(r.phase==='event'){const e=r.event;host.innerHTML=`<div class="activity-content"><div class="activity-title-row"><div><span class="eyebrow">CHUYỆN DỌC ĐƯỜNG</span><h2>${esc(e.title)}</h2></div><span class="location-type"> ${e.npcId!==undefined?'NGƯỜI GIÚP ĐỠ':'CHUYỆN BÊN ĐƯỜNG'}</span></div><div class="event-layout"><div class="event-art ${e.npcId!==undefined?'npc-visit':''}" ${e.npcId!==undefined?`style="--visit-land:url('${new URL(landScene(r),document.baseURI).href}')"`:''}><img src="${e.npcId!==undefined?rivalImage({id:e.npcId}):'Assets/events/'+String(e.art??0).padStart(2,'0')+'.webp'}" alt="${esc(e.title)}"><div><p class="subcopy">${esc(e.desc)}</p>${e.npcId!==undefined&&!heroOpen(SECTS.findIndex(h=>h.id===e.hero))?`<small class="npc-unlock">Gặp gỡ này sẽ mở khóa ${esc(sectFor(e.hero).name)}</small>`:''}</div></div><div class="choice-row">${e.choices.map((c,i)=>`<button class="choice-card" data-event="${i}" ${state.pending||eventChoiceBlocked(r,c)?'disabled':''}><span class="choice-symbol">${i+1}</span><span><b>${esc(c.title)}</b><small>${esc(c.desc)}</small>${eventChoiceBlocked(r,c)?`<small class="choice-blocked">${esc(eventChoiceBlocked(r,c))}</small>`:''}</span></button>`).join('')}</div></div></div>`;host.querySelectorAll('[data-event]').forEach(b=>b.addEventListener('click',()=>chooseEvent(Number(b.dataset.event))));return;}
 if(r.phase==='rest'){const canUp=upgradableBagItems(r).length>0,curseCnt=cursesInBag(r).length;host.innerHTML=`<div class="activity-content"><div class="activity-title-row"><div><span class="eyebrow">SUỐI TĨNH DƯỠNG · LỬA TRẠI</span><h2>Suối Ngọc & Lò Rèn</h2></div><span class="location-type">CHỌN 1 HÀNH ĐỘNG</span></div><div class="choice-row"><button class="choice-card" data-rest="heal"><span class="choice-symbol">≈</span><span><b>Nghỉ bên suối</b><small>Hồi ${35+8*metaLv('rested')}% máu tối đa, miễn phí.</small></span></button><button class="choice-card rest-smith-card" data-rest="upgrade" ${canUp?'':'disabled'}><span class="choice-symbol">⚒</span><span><b>Rèn nâng cấp (+1)</b><small>${canUp?'Chọn 1 trang bị trong túi tôi luyện lên +1 vĩnh viễn (+25% sát thương/khiên/hồi máu hoặc −1s hồi chiêu).':'Tất cả trang bị trong túi đều đã đạt +1.'}</small></span></button>${curseCnt?`<button class="choice-card rest-cleanse-card" data-rest="cleanse"><span class="choice-symbol">✧</span><span><b>Giải Nguyền (${curseCnt})</b><small>Thanh tẩy miễn phí 1 Vật Nguyền khỏi túi hành trang.</small></span></button>`:''}<button class="choice-card" data-rest="stone" ${r.gold<6?'disabled':''}><span class="choice-symbol">◆</span><span><b>Mua thuốc bổ</b><small>Mất 6 đồng, hồi 20 máu và nhận +1 kinh nghiệm thêm.</small></span></button></div></div>`;host.querySelectorAll('[data-rest]').forEach(b=>b.addEventListener('click',()=>restChoice(b.dataset.rest)));return;}
 if(r.phase==='defeat'){host.innerHTML=`<div class="activity-content"><div class="activity-title-row"><div><span class="eyebrow">HÀNH TRÌNH KẾT THÚC · TẦNG ${r.region}</span><h2>Dừng bước</h2></div><span class="location-type">+${r.lastEarned??2} ĐIỂM TÀI</span></div><p class="subcopy">Ngươi đã dừng bước tại ${esc(n?.label||'vùng đất lạ')} (Hồi ${r.region} · Kỷ lục: Tầng ${state.meta.maxFloor}). Vào Sân võ mua kỹ năng mới rồi tiếp tục leo tháp!</p>${journeySummary(r)}<div class="preview-actions"><button class="activity-btn" id="defeat-skills-btn">Vào Sân võ (${state.meta.dao} điểm)</button>${r.combat?.totals?`<button class="activity-btn secondary" id="open-combat-report-btn">📊 Chiến báo trận</button>`:''}<button class="activity-btn secondary" id="restart-btn">Leo lại chuyến mới</button></div></div>`;$('defeat-skills-btn').addEventListener('click',openSkillTree);$('restart-btn').addEventListener('click',()=>newRun(true));if($('open-combat-report-btn'))$('open-combat-report-btn').onclick=()=>showModal('Chiến báo trang bị',combatSummary(r),[{label:'Đóng'}]);return;}
 if(r.phase==='victory'){const nextFloor=r.region+1,healPct=Math.round(Math.min(.95,.5+metaLv('floor_heal')*.15)*100);const isGrand=r.region===4,isEndless=r.region>=5;const nextLand=ACT_LAND_NAMES[nextFloor-1]||'Vô Tận';const actStrip=`<div class="act-progress-strip">${ACT_LAND_NAMES.map((nm,i)=>`<span class="act-pill ${i+1<=r.region?'cleared':i+1===nextFloor?'next':''}">${i+1<=r.region?'✓ ':''}Hồi ${i+1} · ${nm}</span>`).join('')}</div>`;const eyebrow=isGrand?'🏆 HOÀN THÀNH CHIẾN DỊCH 4 VÙNG ĐẤT':isEndless?`CHẾ ĐỘ VÔ TẬN · TẦNG ${r.region}`:`VƯỢT ẢI HỒI ${r.region} / 4`;const headline=isGrand?'BỐN DẤU THIÊNG HỘI TỤ!':`Đã chinh phục ${esc(regionName(r))}!`;const nextBtnLabel=isGrand?'Tiến vào Chế Độ Vô Tận (Tầng 5 → ∞) →':isEndless?`Tiến lên Tầng ${nextFloor} (Vô Tận) →`:`Tiến tới Hồi ${nextFloor}/4 · ${nextLand} →`;host.innerHTML=`<div class="activity-content">${actStrip}<div class="activity-title-row"><div><span class="eyebrow">${eyebrow}</span><h2>${headline}</h2></div><span class="location-type">+${r.lastEarned??12} ĐIỂM TÀI</span></div><p class="subcopy">${isGrand?'Chúc mừng! Bạn đã chinh phục trọn vẹn cả 4 Vùng đất đất Việt và nhận thêm +40 Điểm tài thưởng Phá đảo. Bạn có thể dừng vinh quang hoặc tiếp tục thử sức ở Chế Độ Vô Tận!':`Ngươi đã hạ gục trùm Hồi ${r.region}. +${r.lastEarned??12} Điểm tài đã được lưu giữ${r.firstClearBonus?' (gồm +'+r.firstClearBonus+' thưởng phá kỷ lục)':''}.`}</p>${r.region<=4?storyChapter(r,true)+storyProgress(r):''}${isGrand?renderHeroEpilogue(r):''}${r.lastFused?.length?`<div class="fused-banner"><b>✦ Tự động ghép đồ sau trận!</b>${esc(r.lastFused.join(' · '))}</div>`:''}${journeySummary(r)}<div class="preview-actions"><button class="activity-btn${isGrand?' grand-btn':''}" id="inner-continue">${nextBtnLabel}</button><button class="activity-btn secondary" id="victory-skills-btn">Sân võ (${state.meta.dao} điểm)</button><button class="activity-btn secondary" id="victory-hall-btn">👑 Bảng Vàng</button>${r.combat?.totals?`<button class="activity-btn secondary" id="open-combat-report-btn">📊 Chiến báo trận</button>`:''}<button class="activity-btn secondary" id="victory-restart">${isGrand?'Kết thúc Vinh Quang (Chuyến mới)':'Về chuẩn bị chuyến mới'}</button></div><p class="subcopy">Tiếp tục giữ nguyên hành trang, Thuốc, Bảo vật, đồng và hồi ${healPct}% HP tối đa.${nextFloor===3?' Hồi 3 & Hồi 4 sẽ kích hoạt thêm Luật Tầng thử thách!':nextFloor>=5?' Chế Độ Vô Tận tăng độ khó mỗi tầng để bạn phá kỷ lục!':''}</p></div>`;$('victory-restart').addEventListener('click',()=>newRun(true));$('victory-skills-btn').onclick=openSkillTree;if($('victory-hall-btn'))$('victory-hall-btn').onclick=openHallOfFame;$('inner-continue').onclick=()=>{const prev=r.region;advanceInner();if(current().region!==prev&&current().region<=4)openChapterStory(false);};if($('open-combat-report-btn'))$('open-combat-report-btn').onclick=()=>showModal('Chiến báo trang bị',combatSummary(r),[{label:'Đóng'}]);return;}
}
function itemFacts(id){const d=itemDef(id),q=ACTIVE[id],v=d.stats||{},parts=[];if(d.cat==='stone')return 'Đổi '+salePrice(id)+' đồng · không tham chiến';if(v.atk)parts.push('Công +'+v.atk);if(v.def)parts.push('Thủ +'+v.def);if(v.hp)parts.push('HP +'+v.hp);if(v.qi)parts.push('Khí +'+v.qi);if(v.crit)parts.push('Bạo +'+Math.round(v.crit*100)+'%');if(v.burst)parts.push('Kích phát +'+v.burst+'%');if(v.heal&&d.cat==='cauldron')parts.push('Dưỡng dược +'+v.heal);if(q)parts.push((q.once?'1 lần/trận':q.cd+'s/lần')+(q.cost?' · '+q.cost+' khí':'')+(q.damage?' · ST '+q.damage:'')+(q.shieldScale?' +'+Math.round(q.shieldScale*100)+'% thuẫn':'')+(q.pierce?' · xuyên '+Math.round(q.pierce*100)+'% thủ':'')+(q.drain?' · hút '+Math.round(q.drain*100)+'% máu':'')+(q.heal?' · Hồi '+q.heal:'')+(q.shield?' · Thuẫn '+q.shield:'')+(q.energy?' · Tụ khí '+q.energy:'')+(q.haste?' · -1s hồi chiêu cạnh bên':'')+(q.enemyPoison?' · +'+q.enemyPoison+' độc':'')+(q.bloodPact?' · -10% HP đổi +4 khí':'')+(q.burn?' · đốt '+q.burn+'s':'')+(q.stun?' · ngắt chiêu':''));if(q&&!q.once&&q.damage)parts.push((q.damage/q.cd/shapeOf({id,rot:0}).length).toFixed(1)+' ST/s/ô (gốc)');return parts.join(' · ');}
function sectBadge(id){const d=itemDef(id);return d?.sectOnly?`<span class="sect-exclusive-tag">ĐỘC MÔN · ${esc(sectFor(d.sectOnly).name)}</span>`:'';}
function craftHintBadge(id){const h=craftHintsFor(id);if(!h.length)return '';return `<small class="craft-hint">✦ Ghép với ${esc(itemDef(h[0].partnerId).name)} → ${esc(resultName(h[0].recipeIndex))}${h.length>1?' (+'+(h.length-1)+' công thức)':''}</small>`;}
function fitLabel(id){
 const probe={id,rot:0,uid:'__preview__'},size=shapeOf(probe).length;
 const free=capacity()-occupied(current().items).size;
 let note='Cần xếp lại';
 if(free<size)note='Thiếu '+(size-free)+' ô';
 else for(let rot=0;rot<4;rot++){probe.rot=rot;if(firstFit(probe)){note=rot?'Xoay để đặt':'Đặt vừa';break;}}
 return '<small class="fit-note '+(free<size?'no-room':'')+'">'+size+' ô · '+note+'</small>';
}
const RARITY_LABELS={common:'Thường',rare:'Hiếm',epic:'Sử thi',mythic:'Báu vật',curse:'Vật nguyền'};
function itemCardHeader(d){
 const img=itemImage(d.id),shape=shapeLabel(d.shape);
 return `<div class="item-card-head"><div class="item-card-art">${img?`<img src="${img}" alt=""${itemImageStyle(d.id)}>`:`<span class="choice-symbol">${d.icon}</span>`}</div><div class="item-card-title"><b>${esc(d.name)}</b><small class="item-card-meta"><span class="rarity-text rarity-${d.rarity}">${RARITY_LABELS[d.rarity]||d.rarity}</span> · ${shape}</small></div></div>`;
}
function cardFacts(id){const facts=itemFacts(id);return facts?`<div class="item-card-facts">${facts.split(' · ').map(f=>`<span>${esc(f)}</span>`).join('')}</div>`:'';}
function itemCardDetails(d,bond=false){return `<div class="item-card-body"><p class="item-card-desc">${esc(d.desc)}</p>${cardFacts(d.id)}${DIRECTION_LINKS[d.id]?'<small class="direction-note">'+esc(directionLabel({id:d.id,rot:0}))+'</small>':''}${sectBadge(d.id)}${craftHintBadge(d.id)}</div>`;}
function rewardCard(id,attr){
 const d=itemDef(id),picked=state.pending&&['reward','treasure'].includes(state.pendingSource?.type)&&state.pending.id===id;
 return `<button class="reward-card item-offer${picked?' picked-pending':''}" ${attr}="${id}">${itemCardHeader(d)}${itemCardDetails(d,true)}<div class="item-card-footer">${fitLabel(id)}<span class="offer-select">${picked?'Đang chọn':'Chọn món'}</span></div></button>`;
}
function shopCard(o,i){
 const d=itemDef(o.id),blocked=current().gold<o.price||!!state.pending;
 return `<article class="shop-card item-offer">${itemCardHeader(d)}${itemCardDetails(d)}<div class="item-card-fit">${fitLabel(o.id)}</div><div class="item-card-footer"><strong class="item-price">${o.price} <span>đồng</span>${o.price<normalShopPrice(o.id)?'<small class="market-deal"> · Giá phiên chợ</small>':''}</strong><button class="activity-btn shop-buy" data-shop="${i}" ${blocked?'disabled':''} aria-label="Mua ${esc(d.name)} với ${o.price} đồng">${state.pending?'Chờ đặt đồ':current().gold<o.price?'Thiếu đồng':'Mua'}</button></div></article>`;
}
function shapeLabel(idOrShape){const shape=SHAPES[idOrShape]||SHAPES[itemDef(idOrShape)?.shape]||SHAPES.dot;const d=dimsOf(shape);return `${d.w}×${d.h} ô`;}
let uiLeftTab='map',uiRightTab='bag',uiSceneOverride=null;
function syncScene(){
 const r=current();if(!r)return;
 let sc='map';
 if(r.phase==='battle')sc='battle';
 else if(uiSceneOverride==='map')sc='map';
 else if(uiSceneOverride==='room')sc='room';
 else sc=(r.phase==='map'?'map':'room');
 document.body.dataset.scene=sc;
 document.body.dataset.pending=state.pending?'yes':'no';
 const mobile=matchMedia('(max-width:860px)').matches,detail=$('item-detail');
 const dest=mobile?document.querySelector('.bp-inventory-zone'):document.querySelector('.bp-activity-zone');
 if(detail.parentNode!==dest){if(mobile)$('placement-preview').after(detail);else dest.appendChild(detail);}
 $('room-jump').hidden=sc!=='room'||!mobile;
 $('room-jump').textContent=state.pending?'Đặt đồ':'Túi ↕';
 const mb=$('toggle-map-btn'),bb=$('toggle-bag-btn');
 if(mb){mb.hidden=(r.phase==='battle'||r.phase==='map');mb.classList.toggle('active',sc==='map');mb.textContent=(r.phase!=='map'&&sc==='map')?'↩ Quay lại':'🗺 Bản đồ';}
 if(bb){bb.hidden=(r.phase!=='map');bb.classList.toggle('active',sc==='room');bb.textContent=sc==='room'?'🗺 Về bản đồ':'🎒 Mở Túi';}
 for(const btn of [mb,bb])if(btn)btn.setAttribute('aria-label',btn.textContent);
 if(sc==='room')requestAnimationFrame(()=>{if(document.body.dataset.scene==='room'&&!state.drag){renderBag();paintBagFired(current());}});
}
function setLeftTab(tab){
 uiLeftTab=tab;
 uiSceneOverride=(tab==='map'?'map':tab==='activity'?'room':null);
 syncScene();
}
let activeDrawer=null;
const DRAWER_TITLES={rivals:'👥 Quần Hùng Tranh Đoạt',synergy:'✦ Ghép Đồ & Cộng Hưởng',dao:'✦ Rèn luyện & Sân võ',system:'⚙ Hệ Thống & Cài Đặt'};
function openDrawer(name){
 if(activeDrawer===name){closeDrawer();return;}
 activeDrawer=name;
 const bd=$('drawer-backdrop');if(!bd)return;
 bd.hidden=false;
 refreshDrawerLayout(true);
 if($('drawer-title'))$('drawer-title').textContent=DRAWER_TITLES[name]||'Bảng phụ';
 document.querySelectorAll('[data-drawer-pane]').forEach(el=>el.hidden=el.dataset.drawerPane!==name);
 document.querySelectorAll('[data-drawer]').forEach(b=>b.classList.toggle('active',b.dataset.drawer===name));
}
function refreshDrawerLayout(reset=false){const root=$('drawer-backdrop');if(!root?.querySelectorAll||root.hidden)return;prepareModalPanes(root);for(const box of root.querySelectorAll('.synergy-list'))paginateModalList(box,'.synergy-list',reset);}
function closeDrawer(){
 activeDrawer=null;
 const bd=$('drawer-backdrop');if(bd)bd.hidden=true;
 document.querySelectorAll('[data-drawer]').forEach(b=>b.classList.remove('active'));
}
function setRightTab(tab){
 uiRightTab=tab;
 if(tab==='synergy'||tab==='dao')openDrawer(tab);
 else closeDrawer();
 if(tab==='bag')requestAnimationFrame(()=>{renderBag();paintBagFired(current());});
}
function renderMapQuickDock(){
 const dock=$('map-quick-dock'),r=current();if(!dock||!r)return;
 if(r.phase!=='map'){
  dock.innerHTML=`<div class="dock-row"><div><b>Đang xử lý địa điểm hiện tại</b><small>Quay lại địa điểm để tiếp tục hành trình.</small></div><button class="activity-btn" id="dock-go-activity">Mở Địa điểm →</button></div>`;
  const b=$('dock-go-activity');if(b)b.onclick=()=>setLeftTab('activity');
  return;
 }
 const pick=r.selectedNode!==undefined&&r.selectedNode!==null?nodeById(r.selectedNode):null;
 if(!pick){dock.innerHTML=`<div class="dock-row"><small>${esc(regionName(r))} · ${esc(trail(r)?.name||'Đường cũ')} · Chọn một địa điểm viền vàng.</small></div>`;return;}
 const enemy=isCombatNode(pick)?createEnemy(pick):null;
 const sub=enemy?`${enemy.name} · HP ${enemy.maxHp} · Công ${enemy.atk} · Thủ ${enemy.def} ${hazard(enemy)}`:(NODE_REWARDS[pick.type]||'Cơ hội chưa rõ');
 const storyBtn=storyAct(r)&&r.completed.length<=1?'<button class="activity-btn secondary" id="dock-story-btn">Chuyện bốn miền</button>':'';
 const blessBtn=r.blessingPending&&r.completed.length<=1?`<button class="activity-btn blessing-dock-btn" id="dock-blessing-btn">✦ Lời Chúc</button>`:'';
 dock.innerHTML=`<div class="dock-row"><img class="land-thumb" src="${landScene(r)}" alt=""><div class="dock-info"><span class="route-stamp">${esc(regionName(r))} · ${esc(trail(r)?.name||'Đường cũ')}</span><b>${esc(pick.label)} · ${esc(encounterLabel(pick))}</b><small>${esc(sub)}</small><small class="route-ahead-note">${pathHint(pick.id,r)}</small><small class="land-story">${esc(landStory(r).desc)}</small>${storyAct(r)?`<small class="story-map-goal">${esc(storyAct(r).goal)}</small>`:''}</div><div class="dock-actions"> ${storyBtn}${blessBtn}<button class="activity-btn secondary" id="dock-detail-btn">Chi tiết</button><button class="activity-btn" id="dock-enter-btn">Tiến vào →</button></div></div>`;
 const sb=$('dock-story-btn');if(sb)sb.onclick=storyBook;
 const bb=$('dock-blessing-btn');if(bb)bb.onclick=openStartingBlessing;
 const eb=$('dock-enter-btn');if(eb)eb.onclick=()=>{enterNode(pick.id);setLeftTab('activity');};
 const db=$('dock-detail-btn');if(db)db.onclick=()=>{setLeftTab('activity');if(matchMedia('(max-width:860px)').matches)$('activity-panel').scrollIntoView({block:'start'});};
}
let previousPhase=null,previousPending=null,previousNode=null;
function updateGuide(){const r=current(),p=state.pending,phase=r.phase;const hints={prepare:'Kiểm tra đối thủ và sắp xếp hành trang trước khi khai chiến.',map:'Chọn một địa điểm sáng trên bản đồ, rồi bấm Tiến vào.',rival:'Xem hành trang đối thủ trước khi quyết định giao đấu.',battle:'Đang tự động giao chiến. Theo dõi trang bị và thể lực.',reward:'Chọn một chiến lợi phẩm hoặc bỏ qua.',treasure:'Chọn một bảo vật hoặc bỏ qua.',merchant:'Mua vật phẩm, đặt vào túi rồi rời chợ.',event:'Đọc chuyện dọc đường và chọn cách xử lý.',rest:'Chọn hồi phục hoặc rèn luyện.',claimed:'Bảo vật đã bị lấy. Tiếp tục hành trình.',finalboss:'Chuẩn bị túi đồ trước khi đối đầu yêu vương.',defeat:'Hành trình kết thúc. Dùng Điểm tài củng cố căn cơ.',victory:'Đã thông quan. Có thể bắt đầu chuyến mới.'};$('next-step').textContent=p?'Đang chờ đặt '+itemDef(p.id).name+' — chọn ô trống hoặc bấm Tự xếp.':hints[phase]||'Tiếp tục hành trình.';$('nav-map').disabled=phase==='battle';$('nav-action').textContent=phase==='battle'?'Chiến đấu':'Địa điểm';$('nav-bag').classList.toggle('nav-active',!!p);$('nav-action').classList.toggle('nav-active',!p&&phase!=='map');$('nav-map').classList.toggle('nav-active',!p&&phase==='map');const initial=previousPhase===null;const phaseChanged=!initial&&phase!==previousPhase;const pendingAdded=!initial&&p&&p.uid!==previousPending;
 const placedInShop=phase==='merchant'&&previousPending&&!p;
 if(phaseChanged||initial){uiSceneOverride=null;$('activity-panel').scrollTop=0;}
 if(pendingAdded){uiSceneOverride='room';}
 syncScene();
 const actTab=$('tab-left-activity');if(actTab){actTab.innerHTML=(phase==='battle'?'⚔ Chiến đấu':'📜 Địa điểm')+' <i class="tab-dot" id="activity-dot"'+(phase==='map'?' hidden':'')+'></i>';}

 const fc=$('fuse-count-pill');if(fc){const cnt=fusionLinks(r.items).length;fc.textContent=String(cnt);fc.classList.toggle('has-fuse',cnt>0);}
 renderMapQuickDock();
 previousPhase=phase;previousPending=p?.uid||null;previousNode=r.selectedNode;if(matchMedia('(max-width:860px)').matches&&(phaseChanged||pendingAdded||placedInShop)){
 requestAnimationFrame(()=>{if(document.body.dataset.scene==='room'&&!state.pending)$('activity-panel').scrollIntoView({block:'start',behavior:'instant'});else window.scrollTo(0,0);});
 }}
function renderOnboarding(){const host=$('onboarding-bar'),r=current();if(!host||!r)return;if(state.meta.tutorialDone||(state.meta.clears||0)>0){host.hidden=true;return;}
 let step=1,title='Bước 1/4 · Chọn lối đi trên bản đồ',msg='Chạm một địa điểm sáng viền vàng rồi bấm "Tiến vào địa điểm" để bắt đầu hành trình.';
 if(r.phase==='defeat'||r.phase==='victory'){step=4;title='Bước 4/4 · Mua kỹ năng & Leo lại';msg='Vào Sân võ dùng Điểm tài mua kỹ năng vĩnh viễn, rồi tiếp tục leo tầng cao hơn!';}
 else if(r.phase==='prepare'||r.phase==='battle'||r.phase==='finalboss'){step=3;title='Bước 3/4 · Tự động giao chiến';msg='Chỉ món trong túi chiến đấu phát huy hiệu lực. Hãy kiểm tra hành trang trước khi khai chiến. Có thể đổi tốc độ ×1/×2/×4.';}
 else if(r.completed.length>1||r.visited.length>1){step=2;title='Bước 2/4 · Đặt cạnh nhau để Tự Ghép Đồ';msg='Bấm "Công thức" để xem 34 công thức ghép. Đặt 2 nguyên liệu sát cạnh nhau (sáng viền vàng) — thắng 1 trận sẽ tự động ghép đồ miễn phí!';}
 host.hidden=false;host.innerHTML=`<div><strong>Hướng dẫn nhanh · ${title}</strong><span>${msg}</span></div><button type="button" id="dismiss-onboarding">Đã hiểu</button>`;
 $('dismiss-onboarding').onclick=()=>{state.meta.tutorialDone=true;save();host.hidden=true;};
}
function refreshActivityLayout(){const root=$('activity-panel');if(!root?.querySelectorAll)return;for(const box of root.querySelectorAll('.dps-list'))paginateModalList(box,'.dps-list');}
function render(){if(!current())return;initJourney(current());initRivals(current());syncEnemyArt(current());checkAchievements();renderRivals();$('main-grid').classList.toggle('battle-mode',current().phase==='battle');renderStats();renderProgress();drawMap();renderBag();renderItemDetail();renderSynergy();renderActivity();refreshActivityLayout();paintBagFired(current());updateGuide();renderOnboarding();}
function save(){try{if(current()){initJourney(current());migrateEncounterPools(current());initRivals(current());syncEnemyArt(current());current().hp=Math.max(0,Math.min(current().hp,stats().hpMax));}const data={meta:state.meta,run:current(),pending:state.pending,pendingSource:state.pendingSource,setupPending:state.setupPending};const encoded=JSON.stringify(data);
 if(data.run?.phase!=='battle'&&!data.pending){
  const key=STORE_KEY+'_backup';
  try{if(localStorage.getItem(key)!==encoded)localStorage.setItem(key,encoded);}catch{}
 }
 localStorage.setItem(STORE_KEY,encoded);$('save-status').textContent='Đã tự lưu';setTimeout(()=>$('save-status').textContent='Tự động lưu',900);}catch(e){$('save-status').textContent='Không lưu được';}}
function load(){
 const clean=clone(state.meta);
 let original;
 try{original=localStorage.getItem(STORE_KEY);}catch{return false;}
 if(original&&readRun(original))return true; if(!original&&readRun())return true;
 state.run=null;state.pending=state.pendingSource=null;state.meta=clone(clean);
 if(original||localStorage.getItem(STORE_KEY+'_backup')){
  try{
   if(original)try{localStorage.setItem(STORE_KEY+'_damaged',original);}catch{}
   const backup=localStorage.getItem(STORE_KEY+'_backup');
   if(backup&&readRun(backup)){setTimeout(()=>toast('Đã khôi phục bản lưu dự phòng.'),800);return true;}
  }catch{}
  state.run=null;state.pending=state.pendingSource=null;state.meta=clean;
  setTimeout(()=>toast('Không đọc được bản lưu. Hãy nhập lại tệp đã xuất.'),800);
 }
 return false;
}
function readRun(snapshot){try{const raw=snapshot||localStorage.getItem(STORE_KEY)||localStorage.getItem('tuiCanKhon_giangho_v04')||localStorage.getItem(LEGACY_STORE_KEY);const data=JSON.parse(raw||'null');if(data?.meta){
 data.meta.knownRecipes=[...new Set((Array.isArray(data.meta.knownRecipes)?data.meta.knownRecipes:[]).filter(i=>Number.isInteger(i)&&RECIPES[i]))];
 if(data.run){if(data.run.heroPath){if(Array.isArray(data.run.journal))data.run.journal=data.run.journal.filter(x=>!String(x.text||'').startsWith('Chọn lối đánh:'));if(Array.isArray(data.run.log))data.run.log=data.run.log.filter(x=>!String(x.msg||'').startsWith('Chọn lối đánh:'));}delete data.run.heroPath;delete data.run.heroExclusiveOfferNode;data.run.gifts=Array.isArray(data.run.gifts)?[...new Set(data.run.gifts.filter(k=>typeof k==='string'&&Object.hasOwn(gifts,k)))]:[]}
 if(!Array.isArray(data.meta.oldHeroes))data.meta.oldHeroes=[];
 if(!Number.isSafeInteger(data.meta.battlesWon)||data.meta.battlesWon<0)data.meta.battlesWon=null;
 migrateHeroes(data);state.meta=Object.assign({...state.meta,knownRecipes:[],battlesWon:null,oldHeroes:[],unlockedHeroes:[]},data.meta);syncMeta();}if(data?.run){state.run=data.run;if(state.meta.battlesWon==null){
 const past=state.meta.history||[];
 state.meta.oldHeroes=SECTS.filter(s=>s.id===data.run.sectId||state.meta.clearedSects?.includes(s.id)||past.some(h=>h.sect===s.name)).map(s=>s.id);
 state.meta.battlesWon=Math.max(0,past.reduce((v,h)=>v+(h.report?.wins||0),0)+(['defeat','victory'].includes(data.run.phase)?0:(data.run.report?.wins||0)));}state.setupPending=!!data.setupPending;if(!mapShapeOK(state.run)||!routeOK(state.run)||!Array.isArray(state.run.items)||state.run.items.some(i=>!itemDef(i.id))||!reserveValid(state.run,data.pending)||!pendingValid(data))throw new Error('bad save');migrateEncounterPools(state.run);state.run.completed??=state.run.nodes.filter(n=>n.completed).map(n=>n.id);state.run.visited??=state.run.nodes.filter(n=>n.visited).map(n=>n.id);state.run.log??=[];state.run.rewardOptions??=[];state.run.shop??=[];progression(state.run);if(repairBagLayout(state.run)===false)throw Error("Bố cục túi");state.pending=data.pending&&itemDef(data.pending.id)?data.pending:null;state.pendingSource=state.pending?data.pendingSource:null;migratePeacefulRun(state.run);if(state.run.selectedNode===undefined)state.run.selectedNode=state.run.nodes.find(availableNode)?.id??null;save();return true;}}catch(e){}return false;}
function toast(msg){const el=$('toast');el.textContent=msg;el.classList.add('show');clearTimeout(state.toastTimer);state.toastTimer=setTimeout(()=>el.classList.remove('show'),2200);}
const MODAL_PAGE_RULES={
 '.sect-grid':[6,2],'.recipe-list':[6,3],'.codex-list':[6,2],'.relic-collection':[6,3],'.ach-list':[8,4],'.hall-list':[6,2],'.rest-upgrade-grid':[8,3],'.blessing-row':[5,2],'.choice-row:not(.blessing-row)':[6,3],'.skill-grid':[6,3],'.diary-list':[5,3],'.npc-visit-log':[4,2],'.combat-log':[10,6],'.dps-list':[6,3],'.synergy-list':[8,4]
};
function pageSizeFor(selector,box){
 const limits=MODAL_PAGE_RULES[selector]||[6,3],small=window.innerWidth<=680,short=window.innerHeight<780;
 if(selector==='.codex-list'&&box.querySelector('.pocket-entry'))return small?2:short?3:4;
 if(selector==='.skill-grid')return small?3:short?4:6;
 if(selector==='.sect-grid')return small?2:6;
 return small?limits[1]:short?Math.max(selector==='.sect-grid'?3:2,limits[0]-2):limits[0];
}
function modalSlice(total,size,page){const count=Math.max(1,Math.ceil(total/size));return {count,page:Math.max(0,Math.min(count-1,page)),size};}
function paginateModalList(box,selector,reset=false){
 if(!box||!box.children||!box.parentElement)return;
 const rows=Array.from(box.children),size=pageSizeFor(selector,box);
 let nav=box._pageNav,old=reset?0:(box._pageIndex||0);
 if(!nav){
  nav=document.createElement('div');nav.className='modal-pagebar';nav.innerHTML='<button type="button" class="small-action page-prev" aria-label="Trang trước">← Trước</button><span class="page-label" aria-live="polite"></span><button type="button" class="small-action page-next" aria-label="Trang sau">Sau →</button>';box.before(nav);box._pageNav=nav;
 }
 const prev=nav.querySelector('.page-prev'),next=nav.querySelector('.page-next'),label=nav.querySelector('.page-label');
 function draw(wanted){const p=modalSlice(rows.length,size,wanted);box._pageIndex=p.page;rows.forEach((row,i)=>row.toggleAttribute('data-page-hidden',i<p.page*size||i>=(p.page+1)*size));nav.hidden=p.count<=1;prev.disabled=p.page===0;next.disabled=p.page>=p.count-1;label.textContent=(p.page+1)+' / '+p.count;}
 prev.onclick=()=>draw(box._pageIndex-1);next.onclick=()=>draw(box._pageIndex+1);draw(old);
}
function prepareModalPanes(root){
 for(const group of root.querySelectorAll('.modal-panes,.skill-branches')){
  const panes=Array.from(group.children).filter(p=>p.matches('[data-pane-label],.skill-branch'));if(!panes.length)continue;
  let nav=group._tabNav;if(!nav){if(group._paneIndex==null)group._paneIndex=group.classList.contains('choose-panes')?1:0;nav=document.createElement('div');nav.className='modal-tabbar';group.before(nav);group._tabNav=nav;
   panes.forEach((pane,i)=>{const b=document.createElement('button');b.type='button';b.className='small-action';b.textContent=pane.dataset.paneLabel||pane.querySelector('h4')?.textContent||String(i+1);b.onclick=()=>{group._paneIndex=i;draw()};nav.appendChild(b);});
  }
  function draw(){const mobile=window.innerWidth<=680,idx=group._paneIndex||0;panes.forEach((pane,i)=>pane.toggleAttribute('data-tab-hidden',mobile&&i!==idx));Array.from(nav.children).forEach((b,i)=>b.setAttribute('aria-pressed',String(i===idx)));nav.hidden=!mobile||panes.length<2;}
  draw();
 }
}
function refreshModalLayout(reset=false){
 const root=$('modal-body');if(!root?.querySelectorAll)return;
 prepareModalPanes(root);
 for(const selector of Object.keys(MODAL_PAGE_RULES))for(const box of root.querySelectorAll(selector))paginateModalList(box,selector,reset);
}
function showModal(title,body,actions=[]){
 const root=$('modal-body'),same=$('modal-title').textContent===title&&!$('modal-backdrop').hidden;
 const cache=same?Object.fromEntries(Object.keys(MODAL_PAGE_RULES).map(sel=>[sel,Array.from(root.querySelectorAll(sel),box=>box._pageIndex||0)])):null;
 const tabs=same?Array.from(root.querySelectorAll('.modal-panes,.skill-branches'),g=>g._paneIndex):null;
 closeDrawer();$('modal-title').textContent=title;$('modal-body').innerHTML=body;$('modal-actions').innerHTML='';actions.forEach(a=>{const b=document.createElement('button');b.className='activity-btn '+(a.secondary?'secondary':'');b.textContent=a.label;b.addEventListener('click',()=>{hideModal();a.onClick?.();});$('modal-actions').appendChild(b);});$('modal-backdrop').hidden=false;if(cache){for(const sel of Object.keys(cache))Array.from(root.querySelectorAll(sel)).forEach((box,i)=>box._pageIndex=cache[sel][i]||0);Array.from(root.querySelectorAll('.modal-panes,.skill-branches')).forEach((g,i)=>g._paneIndex=tabs[i]);}refreshModalLayout(!same);$('modal-body').scrollTop=0;}
function hideModal(){if(state.setupPending&&$('start-screen').hidden)return;$('modal-backdrop').hidden=true;}
function journeySummary(r){const t=r.report||{};return `<div class="journey-summary"><b>Tổng kết tầng ${r.region} · ${difficulty(r).label}</b><div class="journey-metrics"><span>Thắng trận<strong>${t.wins||0}/${t.battles||0}</strong></span><span>Gặp gỡ<strong>${r.npcSeen?.length||0}</strong></span><span>Sát thương<strong>${t.damage||0}</strong></span><span>Nhận sát thương<strong>${t.taken||0}</strong></span><span>Hồi phục<strong>${t.healing||0}</strong></span><span>đồng từ trận<strong>${t.loot||0}</strong></span></div><p>${r.visited.map(i=>esc(nodeLabel(i))).join(' → ')}</p></div>`;}
function diary(){const r=current(),m=state.meta;showModal('Nhật ký hành trình',`<div class="modal-panes diary-panes"><section data-pane-label="Tổng kết" class="story-wide"><div class="journey-metrics"><span>Tầng đã thông quan<strong>${m.clears||0}</strong></span><span>Thông quan Cửu U<strong>${m.innerClears||0}</strong></span><span>Điểm tài<strong>${m.dao}</strong></span></div>${journeySummary(r)}</section><section data-pane-label="Gặp gỡ"><h3>Những người đã gặp</h3><div class="npc-visit-log">${(r.npcHistory||[]).map(v=>{const p=FRIENDLY_NPCS.find(x=>x.id===v.id);return p?`<div><img src="${rivalImage(p,'Portraits')}" alt=""><span><b>${esc(p.name)} · Hồi ${v.region}</b><small>${esc(v.choice)} · ${esc(v.detail)}</small></span></div>`:'';}).join('')||'<small>Chưa gặp ai trong chuyến này.</small>'}</div></section><section data-pane-label="Nhật ký"><h3>Ghi chép chuyến hiện tại</h3><div class="diary-list">${(r.journal||[]).map(x=>`<p><small>${esc(x.at)}</small> · ${esc(x.text)}</p>`).join('')||'<p>Chưa có ghi chép.</p>'}</div></section><section data-pane-label="Lịch sử"><h3>Lịch sử các tầng</h3><div class="diary-list">${(m.history||[]).map(x=>`<p><b>Chuyến ${x.journey} · Tầng ${x.region} · ${x.result==='victory'?'Thông quan':'Thất bại'}</b><small>${esc(x.sect)} · ${difficulty(x).label} · +${x.earned} điểm · ${x.steps}/${x.maxSteps||5} địa điểm</small><small>${x.route.map(esc).join(' → ')}</small></p>`).join('')||'<p>Chưa kết thúc chuyến nào trong phiên bản này.</p>'}</div></section></div>`,[{label:'Đóng'}]);}
function pocketCodex(query=''){
 return POCKETS.filter(t=>(t.name+' '+t.rarity+' '+t.desc).toLocaleLowerCase('vi').includes(query)).map(t=>{
  const prices=t.shapes.map(shape=>pocketPrice({shape,kind:t.kind}));
  const mine=(current()?.pockets||[]).filter(p=>p.kind===t.kind).length;
  return `<article class="pocket-entry" style="--pocket:${t.color}"><strong>${t.name}</strong> · ${t.rarity} · ${Math.min(...prices)}–${Math.max(...prices)} đồng
  <p>${t.desc}</p><div>${t.shapes.map(shape=>`<span>${frameIcon(shape)}${pocketPrice({shape,kind:t.kind})} đồng</span>`).join('')}</div>
  ${mine?'<small>Đã gắn '+mine+' túi</small>':''}</article>`;
 }).join('')||'<p>Không tìm thấy túi.</p>';
}
function codex(){const cats={all:'Trang bị',pockets:'Túi (12 loại)',sword:'Kiếm/đao',pill:'Thuốc',talisman:'Bùa chú',armor:'Giáp/y',jade:'Linh ngọc',cauldron:'Vạc',formation:'Trận bàn',beast:'Thú thiêng',ring:'Nhẫn',scroll:'Sách võ',stone:'Đồng'};showModal('Sổ tay','<button class="activity-btn secondary" id="pocket-codex">Xem 12 loại túi</button><div class="codex-controls"><input id="codex-search" placeholder="Tìm trang bị…" aria-label="Tìm trang bị"><select id="codex-cat" aria-label="Nhóm trang bị">'+Object.entries(cats).map(([id,name])=>`<option value="${id}">${name}</option>`).join('')+'</select></div><div id="codex-list" class="codex-list"></div>',[{label:'Đóng'}]);const draw=()=>{const k=$('codex-search').value.toLocaleLowerCase('vi'),cat=$('codex-cat').value;
 $('pocket-codex').textContent=cat==='pockets'?'Xem trang bị':'Xem 12 loại túi';
 $('codex-search').placeholder=cat==='pockets'?'Tìm túi hoặc hiệu ứng…':'Tìm trang bị…';
 if(cat==='pockets'){$('codex-list').innerHTML=pocketCodex(k);refreshModalLayout(true);return;}
 $('codex-list').innerHTML=ITEMS.filter(d=>(cat==='all'||d.cat===cat)&&d.name.toLocaleLowerCase('vi').includes(k)).map(d=>`<div class="codex-item">${imageOrFallback(d.id)}<div><b>${esc(d.name)}</b><small>${{common:'Phổ thông',rare:'Hiếm',epic:'Trân quý',mythic:'Báu vật · Chỉ ghép đồ'}[d.rarity]} · ${shapeOf({id:d.id,rot:0}).length} ô · ${priceOf(d.id)} đồng</small>${sectBadge(d.id)}${(()=>{const q=RECIPES.find((x,i)=>known(i)&&x[2]===d.id);return q?`<small class="craft-hint">Công thức: ${esc(itemDef(q[0]).name)} + ${esc(itemDef(q[1]).name)}</small>`:'';})()}<p>${esc(itemFacts(d.id))}</p><small>${esc(d.desc)}</small></div></div>`).join('')||'<p>Không tìm thấy trang bị.</p>';refreshModalLayout(true);};$('pocket-codex').onclick=()=>{$('codex-search').value='';$('codex-cat').value=$('codex-cat').value==='pockets'?'all':'pockets';draw();};$('codex-cat').onchange=draw;$('codex-search').oninput=draw;draw();}
function exportSave(){if(!current())return;save();const blob=new Blob([JSON.stringify({format:'TCK_SAVE_1',data:{meta:state.meta,run:current(),pending:state.pending,pendingSource:state.pendingSource,setupPending:state.setupPending}},null,2)],{type:'application/json'}),url=URL.createObjectURL(blob),a=document.createElement('a');a.href=url;a.download='Tui_Can_Khon_Save.json';a.click();setTimeout(()=>URL.revokeObjectURL(url),2000);}
function pendingValid(d){
 const r=d.run,p=d.pending,s=d.pendingSource;
 if(!p)return !s;
 if(!s||!itemDef(p.id)||[...r.items,...(r.reserve||[])].some(i=>i.uid===p.uid)||!Number.isInteger(p.rot)||p.rot<0||p.rot>3)return false;
 if(s.type==='shop')return r.phase==='merchant'&&Array.isArray(r.shop)&&Number.isInteger(s.index)&&s.index>=0&&s.index<r.shop.length&&r.shop[s.index]===null&&Number.isSafeInteger(s.price)&&s.price>=0;
 if(s.type==='event')return r.phase==='event';
 if(s.type==='blessing')return r.phase==='map';if(s.type==='reforge')return r.phase==='merchant';
 return ['reward','treasure'].includes(s.type)&&r.phase===s.type&&Array.isArray(r.rewardOptions)&&r.rewardOptions.includes(p.id);
}
function validateSave(d){const r=d?.run,m=d?.meta;const num=x=>Number.isFinite(x)&&x>=0;const validItem=i=>i&&itemDef(i.id)&&typeof i.uid==='string'&&Number.isInteger(i.x)&&Number.isInteger(i.y)&&Number.isInteger(i.rot)&&i.rot>=0&&i.rot<=3;return !!(m&&num(m.dao)&&num(m.atkBonus)&&num(m.hpBonus)&&num(m.runs)&&r&&num(r.gold)&&num(r.hp)&&num(r.journey)&&Array.isArray(r.items)&&r.items.length<=54&&r.items.every(validItem)&&reserveValid(r,d.pending)&&mapShapeOK(r)&&routeOK(r)&&r.nodes.every((n,i)=>n.id===i&&['start','battle','elite','boss','treasure','merchant','event','rest'].includes(n.type))&&Array.isArray(r.completed)&&Array.isArray(r.visited)&&Number.isInteger(r.currentNode)&&r.currentNode>=0&&r.currentNode<r.nodes.length&&['map','rival','prepare','battle','reward','treasure','merchant','event','rest','claimed','finalboss','victory','defeat'].includes(r.phase)&&(!d.pending||validItem(d.pending))&&pendingValid(d)&&validBag(r)&&layoutIsValid(r.items,r.bagW??7,r.bagH??6,r.bagMask||null)&&(!['battle','prepare'].includes(r.phase)||r.enemy&&num(r.enemy.hp)&&num(r.enemy.maxHp)&&num(r.enemy.atk)&&num(r.enemy.def)));}
async function importSave(file){if(!file||file.size>2000000)return toast('Tệp lưu không hợp lệ hoặc quá lớn.');try{const parsed=JSON.parse(await file.text()),d=parsed.format==='TCK_SAVE_1'?parsed.data:parsed;if(!validateSave(d)||!layoutIsValid(d.run.items,d.run.bagW||7,d.run.bagH||6,d.run.bagMask||null))throw new Error('invalid');if(!confirm('Nạp bản lưu này và thay thế tiến trình hiện tại?'))return;const old=localStorage.getItem(STORE_KEY);try{localStorage.setItem(STORE_KEY,JSON.stringify(d));location.reload();}catch(e){if(old)localStorage.setItem(STORE_KEY,old);throw e;}}catch{toast('Không nạp được: tệp lưu hỏng hoặc không tương thích.');}}
function help(){showModal('Cách chơi Dấu Thiêng',`<p><strong>Xếp đồ để phối hợp</strong> · Đặt sát cạnh ngang hoặc dọc. Ngọc +8 sát thương, giáp +8 khiên, vạc +9 máu hồi, thuốc +3 độc, sách +3 nhịp lửa, thú giúp xuyên giáp. Mỗi loại chỉ tính một lần trên mỗi món. Khóa ghép vẫn giữ hiệu ứng phối hợp.</p><p><strong>Bảo vật</strong> · Sau khi thắng, có thể bỏ phần thưởng trang bị để nhận một bảo vật mỗi tầng. Mở Ghép đồ để xem các hiệu ứng đang có.</p><p><strong>1. Bản đồ chiến thuật:</strong> Đường đi được chọn lại mỗi tầng. Nét xanh ngọc chỉ các lối còn đi được sau điểm đang chọn. Dòng dưới tên điểm đến cho biết sau khi qua đó còn đường tới chợ hoặc suối hay không. Chạm vào một địa điểm sáng viền vàng để xem mô tả, mức nguy hiểm và cơ hội. Nút <strong>Yêu thú chiếm đường</strong> luôn dẫn đến trận đánh yêu thú; nút <strong>Thổ phỉ trấn thủ</strong> luôn là đối thủ con người. Hình xem trước chính là đối thủ sẽ xuất hiện trong trận. Sau đó bấm Tiến vào địa điểm. Mỗi điểm chỉ thám hiểm một lần; đi theo các nhánh tiến về đài. Các điểm dấu hỏi có thể gặp người trong truyền thuyết, được tặng đồ hoặc chỉ đường. Không có giao đấu giữa các nhân vật Việt.</p><p><strong>2. túi hành trang:</strong> Túi khởi đầu có 5 × 4 ô. Mỗi Chợ bán 3–4 túi trong 12 loại. Mỗi món phải nằm trọn trong một túi duy nhất để nhận hiệu ứng. Hai túi cùng màu không ghép thành một. Xem hiệu ứng đang dùng trong bảng Ghép đồ. Chạm dấu + để chọn vị trí, xoay khung rồi xác nhận gắn. Khung phải chạm cạnh túi và không được chồng ô. Ô tối chưa dùng được. Tối đa 54 ô trên lưới 9 × 6. Kho dự trữ bên dưới chứa 48 món không chiếm ô, không cộng chỉ số, không ghép đồ và không kích hoạt trong trận. Chạm chọn món dự trữ rồi chạm ô túi, hoặc kéo từ kho vào túi. Vật nguyền không cất được. Túi rộng giúp bắt đầu với 5 × 5 hoặc 6 × 5. Chạm chọn một vật phẩm rồi chạm ô trống để chuyển, hoặc kéo thả. Nhấn <strong>R</strong> hoặc nút Xoay để xoay. Khi nhận đồ mới, chạm ô trống hoặc dùng Tự xếp. Nút Bỏ chọn giúp tránh di chuyển nhầm. <strong>Ghép đồ tự động:</strong> Thay vì cộng chỉ số lẻ, đặt 2 nguyên liệu đúng công thức (xem trong nút <strong>Công thức</strong>) sát cạnh nhau sẽ hiện viền vàng chờ kích hoạt — chỉ cần <strong>thắng 1 trận</strong> là tự động ghép đồ miễn phí thành trang bị cấp cao hoặc 1 trong 6 <strong>Báu vật (Mythic)</strong> độc quyền. Nút <strong>Tự xếp</strong> dồn đồ để dành chỗ trống. Nếu cặp ghép thay đổi, hãy xem trước khi đồng ý. Vị trí có thể thay đổi thứ tự ra chiêu.</p><p><strong>3. Tự động chiến đấu:</strong> Khi gặp yêu thú hoặc đối thủ, chuẩn bị hành trang rồi khai chiến trên võ đài với hoạt ảnh xuất chiêu và phản kích. Mỗi trang bị có chu kỳ và chi phí thể lực riêng; thuốc hồi máu tự động khi bị thương, mỗi trận một lần. Khiên, độc, thiêu đốt và ngắt chiêu ảnh hưởng trực tiếp đến trận đấu. Mỗi mục tiêu chỉ có thể bị ngắt chiêu một lần trong 3 giây. Trang bị hỗ trợ kích hoạt trước, sau đó theo thứ tự ô từ trên xuống, trái sang phải. Túi bị khóa khi giao chiến. Có thể đổi tốc độ ×1/×2/×4 trong trận. Chỉ số Công kích là sát thương đòn cơ bản; sát thương trang bị hiển thị trực tiếp trên từng kỹ năng.</p><p><strong>4. Cơ hội:</strong> Chiến thắng có thể nhận đồ, đồng. Chợ cho phép mua trang bị; suối giúp hồi phục; chuyện dọc đường có nhiều lựa chọn.</p><p><strong>5. Điểm tài:</strong> Sau khi hạ trùm mỗi tầng, có thể leo tiếp Tầng 2, 3, 4… vô hạn (từ Tầng 3 xuất hiện Luật Tầng Thử thách và địch mạnh dần). Dù thắng hay thua, Điểm tài mang về dùng trong Sân võ để mở khóa 22 kỹ năng theo 3 nhánh (Võ nghệ, Nghề thủ công, May mắn) rồi leo lại mạnh mẽ hơn. Hệ thống Ngũ hành gồm đủ 5 hệ Kim–Mộc–Thủy–Hỏa–Thổ tương sinh. Tiến trình được tự động lưu trong trình duyệt. Trang chính có nút Xuất/Nạp bản lưu; Nhật ký ghi lại kết quả và Sổ tay giải thích trang bị.</p>`,[{label:'Đã hiểu'}]);}
const AUDIO_PREF_KEY='tck_audio_v44';
let audioCtx=null,sfxBus=null,bgmBus=null,noiseBuf=null,musicTimer=null,musicIndex=0,soundEnabled=true,musicEnabled=true,sfxVol=.85,bgmVol=.52,lastCueAt={};
try{const ap=JSON.parse(localStorage.getItem(AUDIO_PREF_KEY)||'null');if(ap){soundEnabled=ap.sfx!==false;musicEnabled=ap.music!==false;if(typeof ap.sfxVol==='number')sfxVol=Math.max(0,Math.min(1,ap.sfxVol));if(typeof ap.bgmVol==='number')bgmVol=Math.max(0,Math.min(1,ap.bgmVol));}}catch{}
function saveAudioPrefs(){try{localStorage.setItem(AUDIO_PREF_KEY,JSON.stringify({sfx:soundEnabled,music:musicEnabled,sfxVol,bgmVol}));}catch{}}
function audioReady(){
 try{
  if(!audioCtx){
   const AC=window.AudioContext||window.webkitAudioContext;if(!AC)return null;
   audioCtx=new AC();
   const comp=audioCtx.createDynamicsCompressor();
   comp.threshold.value=-18;comp.knee.value=18;comp.ratio.value=6;
   sfxBus=audioCtx.createGain();sfxBus.gain.value=sfxVol;
   bgmBus=audioCtx.createGain();bgmBus.gain.value=bgmVol;
   sfxBus.connect(comp);bgmBus.connect(comp);comp.connect(audioCtx.destination);
  }
  if(audioCtx.state==='suspended')audioCtx.resume().catch(()=>{});
  return audioCtx;
 }catch{return null;}
}
function getNoiseBuf(){
 if(noiseBuf||!audioCtx)return noiseBuf;
 const len=Math.floor(audioCtx.sampleRate*.5);
 const buf=audioCtx.createBuffer(1,len,audioCtx.sampleRate);
 const data=buf.getChannelData(0);
 for(let i=0;i<len;i++)data[i]=Math.random()*2-1;
 return (noiseBuf=buf);
}
function tone(freq,at,duration,volume=.06,type='sine',endFreq=null,bus='sfx'){
 const a=audioCtx;if(!a)return;
 const dst=bus==='bgm'?(bgmBus||a.destination):(sfxBus||a.destination);
 const o=a.createOscillator(),g=a.createGain();
 o.type=type;o.frequency.setValueAtTime(Math.max(20,freq),at);
 if(endFreq&&endFreq>20)o.frequency.exponentialRampToValueAtTime(endFreq,at+duration);
 g.gain.setValueAtTime(.0008,at);
 g.gain.exponentialRampToValueAtTime(Math.max(.001,volume),at+Math.min(.02,duration*.25));
 g.gain.exponentialRampToValueAtTime(.0008,at+duration);
 o.connect(g);g.connect(dst);o.start(at);o.stop(at+duration+.02);
}
function noiseHit(at,duration,volume=.06,filterType='bandpass',freq=1200,q=1.2,endFreq=null,bus='sfx'){
 const a=audioCtx,buf=getNoiseBuf();if(!a||!buf)return;
 const dst=bus==='bgm'?(bgmBus||a.destination):(sfxBus||a.destination);
 const src=a.createBufferSource(),flt=a.createBiquadFilter(),g=a.createGain();
 src.buffer=buf;flt.type=filterType;flt.frequency.setValueAtTime(freq,at);flt.Q.value=q;
 if(endFreq)flt.frequency.exponentialRampToValueAtTime(Math.max(40,endFreq),at+duration);
 g.gain.setValueAtTime(.0008,at);
 g.gain.exponentialRampToValueAtTime(Math.max(.001,volume),at+Math.min(.012,duration*.2));
 g.gain.exponentialRampToValueAtTime(.0008,at+duration);
 src.connect(flt);flt.connect(g);g.connect(dst);src.start(at);src.stop(at+duration+.02);
}
function pluckNote(freq,at,dur=.55,vol=.042,bus='bgm'){
 tone(freq,at,dur,vol,'triangle',null,bus);
 tone(freq*2,at,dur*.45,vol*.32,'sine',null,bus);
}
function warDrum(at,vol=.07,bus='bgm'){
 tone(112,at,.18,vol,'sine',44,bus);
 noiseHit(at,.07,vol*.35,'lowpass',420,.8,120,bus);
}
function playCue(kind){
 if(!soundEnabled)return;
 const a=audioReady();if(!a||a.state!=='running')return;
 const t=a.currentTime;
 if(lastCueAt[kind]&&t-lastCueAt[kind]<.045)return;
 lastCueAt[kind]=t;
 if(kind==='click'){tone(560,t,.04,.035,'triangle',340);return;}
 if(kind==='rotate'){tone(420,t,.06,.04,'triangle',680);return;}
 if(kind==='place'){tone(240,t,.08,.06,'sine',110);noiseHit(t,.045,.035,'lowpass',900,1);return;}
 if(kind==='buy'){tone(2150,t,.08,.045,'sine',2400);tone(2850,t+.06,.16,.05,'sine',3100);return;}
 if(kind==='sword'||kind==='cast'){noiseHit(t,.13,.075,'bandpass',2200,1.4,650);tone(980,t,.11,.045,'triangle',360);return;}
 if(kind==='hit'){tone(155,t,.14,.085,'sine',48);noiseHit(t,.08,.065,'lowpass',750,1,200);return;}
 if(kind==='crit'){
  warDrum(t,.11,'sfx');noiseHit(t,.16,.09,'bandpass',2600,1.2,700);
  tone(587.33,t+.02,.18,.06,'sawtooth',880);
  tone(880,t+.06,.24,.055,'triangle');tone(1174.66,t+.1,.3,.045,'sine');return;
 }
 if(kind==='shield'){
  tone(196,t,.22,.07,'triangle',140);tone(293.66,t+.02,.26,.05,'sine');
  tone(587.33,t+.03,.18,.035,'triangle');noiseHit(t,.05,.04,'bandpass',1400,2);return;
 }
 if(kind==='heal'){[587.33,739.99,880,1174.66].forEach((f,i)=>tone(f,t+i*.055,.24,.042,'sine'));return;}
 if(kind==='fire'){
  noiseHit(t,.22,.085,'bandpass',950,.9,320);
  tone(220,t,.18,.055,'sawtooth',105);tone(330,t+.05,.16,.035,'triangle',150);return;
 }
 if(kind==='lightning'){
  noiseHit(t,.11,.08,'highpass',2800,1.1);
  tone(920,t,.07,.055,'sawtooth',1480);tone(1320,t+.045,.12,.045,'square',640);return;
 }
 if(kind==='ice'){
  [1567.98,2093,2637.02].forEach((f,i)=>tone(f,t+i*.04,.22,.038,'sine'));
  noiseHit(t,.14,.045,'highpass',3400,1.5);return;
 }
 if(kind==='poison'){
  tone(310,t,.1,.045,'sine',520);tone(260,t+.07,.12,.045,'sine',470);
  tone(390,t+.14,.1,.035,'triangle',600);return;
 }
 if(kind==='forge'){
  noiseHit(t,.05,.075,'highpass',2200,1.4);
  tone(880,t,.24,.055,'triangle',860);tone(1318.5,t,.3,.04,'sine');tone(2489,t,.18,.028,'sine');
  tone(587.33,t+.12,.22,.045,'triangle');tone(880,t+.18,.32,.045,'sine');return;
 }
 if(kind==='blessing'||kind==='unlock'){
  [293.66,440,587.33,659.25,880].forEach((f,i)=>pluckNote(f,t+i*.065,.42,.05,'sfx'));return;
 }
 if(kind==='curse'){
  tone(110,t,.42,.07,'sawtooth',82);tone(155.56,t+.04,.44,.055,'triangle',116.5);
  noiseHit(t,.25,.04,'lowpass',450,1);return;
 }
 if(kind==='cleanse'){
  [523.25,659.25,783.99,1046.5].forEach((f,i)=>tone(f,t+i*.06,.34,.048,'sine'));return;
 }
 if(kind==='boss'||kind==='battle_start'){
  warDrum(t,.1,'sfx');warDrum(t+.18,.12,'sfx');
  if(kind==='boss'){tone(146.83,t+.2,.55,.065,'triangle',138);tone(220,t+.22,.5,.04,'sine');}
  return;
 }
 if(kind==='victory'){
  warDrum(t,.08,'sfx');
  [392,440,523.25,659.25,783.99,1046.5].forEach((f,i)=>pluckNote(f,t+.05+i*.07,.45,.05,'sfx'));return;
 }
 if(kind==='defeat'){
  [293.66,261.63,220,196,146.83].forEach((f,i)=>tone(f,t+i*.12,.38,.05,'sine'));return;
 }
 tone(440,t,.12,.04,'triangle');
}
function updateAudio(){
 if($('sound-btn')){$('sound-btn').textContent=soundEnabled?'🔊 Âm thanh: Bật':'🔇 Âm thanh: Tắt';$('sound-btn').setAttribute('aria-pressed',soundEnabled);}
 if($('music-btn')){$('music-btn').textContent=musicEnabled?'🎵 Nhạc: Bật':'🔕 Nhạc: Tắt';$('music-btn').setAttribute('aria-pressed',musicEnabled);}
 if($('hud-sound-btn')){$('hud-sound-btn').textContent=soundEnabled?'🔊':'🔇';$('hud-sound-btn').classList.toggle('muted',!soundEnabled);$('hud-sound-btn').setAttribute('aria-pressed',soundEnabled);}
 if($('hud-music-btn')){$('hud-music-btn').textContent=musicEnabled?'🎵':'🔕';$('hud-music-btn').classList.toggle('muted',!musicEnabled);$('hud-music-btn').setAttribute('aria-pressed',musicEnabled);}
}
function scheduleMusicLoop(){
 clearTimeout(musicTimer);musicTimer=null;
 if(!musicEnabled)return;
 const inBattle=current()?.phase==='battle';
 const stepMs=inBattle?360:580;
 musicTimer=setTimeout(()=>{musicBeat();scheduleMusicLoop();},stepMs);
}
const BGM_BATTLE_PHRASES=[
 [293.66,349.23,392,440,392,349.23,293.66,261.63,293.66,440,523.25,440,392,349.23,329.63,293.66],
 [349.23,440,523.25,587.33,523.25,440,392,349.23,392,440,523.25,440,349.23,329.63,293.66,261.63],
 [293.66,392,440,523.25,587.33,523.25,440,392,440,523.25,659.25,587.33,523.25,440,392,293.66]
];
const BGM_PEACE_PHRASES=[
 [293.66,329.63,392,440,493.88,440,392,329.63,293.66,440,587.33,493.88,440,392,329.63,293.66],
 [329.63,392,440,493.88,587.33,493.88,440,392,440,587.33,659.25,587.33,493.88,440,392,329.63],
 [293.66,392,440,493.88,440,392,329.63,293.66,220,293.66,329.63,392,440,392,329.63,293.66]
];
const BGM_FORM=[0,1,0,2];
function musicBeat(){
 if(!musicEnabled||!audioCtx||audioCtx.state!=='running'||document.hidden)return;
 const r=current(),inBattle=r?.phase==='battle',isBoss=inBattle&&r?.nodes?.[r.activeNode]?.type==='boss';
 const t=audioCtx.currentTime;
 const total=musicIndex++,step=total%16,phraseIdx=BGM_FORM[Math.floor(total/16)%BGM_FORM.length];
 if(inBattle){
  const f=BGM_BATTLE_PHRASES[phraseIdx][step];
  pluckNote(f,t,.34,.034,'bgm');
  if(step%4===0)warDrum(t,isBoss?.085:.06,'bgm');
  else if(step%4===2)warDrum(t,isBoss?.058:.04,'bgm');
  else if(step%2===1)noiseHit(t,.035,.016,'bandpass',1800,2,null,'bgm');
  if(step%4===0)tone(f/2,t,.44,.024,'triangle',null,'bgm');
  if(isBoss&&step===0)tone(146.83,t,.9,.028,'triangle',144,'bgm');
 }else{
  const f=BGM_PEACE_PHRASES[phraseIdx][step];
  if(step%8!==7)pluckNote(f,t,.72,.028,'bgm');
  if(step%4===0)tone(f/2,t,.98,.018,'sine',null,'bgm');
  if(step%8===4)tone(phraseIdx===1?659.25:587.33,t+.05,.85,.012,'sine',null,'bgm');
 }
}
function unlockAudioOnce(){
 if(!audioReady())return;
 if(musicEnabled&&!musicTimer){musicBeat();scheduleMusicLoop();}
}
function showStartScreen(){if(current()?.phase==='battle'&&state.battleTimer){clearTimeout(state.battleTimer);state.battleTimer=null;}$('start-screen').hidden=false;$('start-continue').textContent=state.setupPending?'Khởi hành':'Tiếp tục hành trình';$('start-summary').textContent=state.setupPending?'Chọn tướng, xếp hành trang rồi ghé bến Hồ Tây.':current().sect+' · Chuyến '+current().journey+' · '+nodeLabel(current().currentNode);}
function dismissStart(){ $('start-screen').hidden=true;if(state.setupPending)beginHeroSelection(true);else if(current().phase==='battle')startAutoBattle();}
function bind(){window.addEventListener('resize',()=>{if(!$('modal-backdrop').hidden)refreshModalLayout();if(!$('drawer-backdrop').hidden)refreshDrawerLayout();refreshActivityLayout();});document.addEventListener('click',e=>{if(e.target.closest?.('[data-relic-book]'))relicBook();});$('mastery-btn').onclick=masteryBook;$('skills-btn').onclick=openSkillTree;if($('open-skill-tree-btn'))$('open-skill-tree-btn').onclick=openSkillTree;if($('ach-btn'))$('ach-btn').onclick=openAchievements;if($('hall-btn'))$('hall-btn').onclick=openHallOfFame;$('diary-btn').onclick=diary;$('story-btn').onclick=storyBook;$('start-story-btn').onclick=storyBook;$('start-cinema-btn').onclick=()=>openStoryCinema();$('cinema-prev').onclick=()=>stepStoryCinema(-1);$('cinema-next').onclick=()=>stepStoryCinema(1);$('cinema-skip').onclick=closeStoryCinema;document.addEventListener('keydown',e=>{if(!storyCinema)return;if(['ArrowRight','ArrowLeft','Escape'].includes(e.key)||([' ','Enter'].includes(e.key)&&e.target?.tagName!=='BUTTON')){e.preventDefault();e.stopImmediatePropagation();if(e.key==='Escape')closeStoryCinema();else if(e.key==='ArrowLeft')stepStoryCinema(-1);else stepStoryCinema(1);}else if(e.key==='Tab'){const controls=[$('cinema-prev'),$('cinema-next'),$('cinema-skip')].filter(b=>!b.disabled);if(!controls.length)return;const idx=controls.indexOf(document.activeElement);e.preventDefault();controls[(idx+(e.shiftKey?-1:1)+controls.length)%controls.length].focus?.();}},true);$('codex-btn').onclick=codex;$('export-btn').onclick=exportSave;$('import-btn').onclick=()=>$('import-save').click();$('import-save').onchange=e=>{const f=e.target.files[0];e.target.value='';importSave(f);};const toggleSfx=()=>{audioReady();soundEnabled=!soundEnabled;saveAudioPrefs();updateAudio();if(soundEnabled)playCue('buy');};
 const toggleMusic=()=>{audioReady();musicEnabled=!musicEnabled;saveAudioPrefs();clearTimeout(musicTimer);musicTimer=null;if(musicEnabled){musicBeat();scheduleMusicLoop();}updateAudio();};
 if($('sound-btn'))$('sound-btn').onclick=toggleSfx;
 if($('hud-sound-btn'))$('hud-sound-btn').onclick=toggleSfx;
 if($('music-btn'))$('music-btn').onclick=toggleMusic;
 if($('hud-music-btn'))$('hud-music-btn').onclick=toggleMusic;
 if($('sfx-vol')){$('sfx-vol').value=Math.round(sfxVol*100);$('sfx-vol').oninput=e=>{sfxVol=Number(e.target.value)/100;if(sfxBus)sfxBus.gain.value=sfxVol;saveAudioPrefs();};}
 if($('bgm-vol')){$('bgm-vol').value=Math.round(bgmVol*100);$('bgm-vol').oninput=e=>{bgmVol=Number(e.target.value)/100;if(bgmBus)bgmBus.gain.value=bgmVol;saveAudioPrefs();};}
 updateAudio();
 document.addEventListener('pointerdown',unlockAudioOnce,{once:true});
 document.addEventListener('keydown',unlockAudioOnce,{once:true});$('start-continue').onclick=dismissStart;$('menu-btn').onclick=showStartScreen;document.addEventListener('click',e=>{if(e.target.closest('button[data-shop],button[data-reward],button[data-treasure]'))playCue('buy');else if(e.target.closest('button[data-recipe]'))playCue('forge');else if(e.target.closest('button')&&!e.target.closest('#sound-btn,#music-btn'))playCue('click');});$('forge-btn').onclick=forgeMenu;$('expand-btn').onclick=expandBag;$('breakthrough-btn').onclick=breakthrough;
 $('help-btn').addEventListener('click',help);$('new-run-btn').addEventListener('click',()=>newRun(false));$('rotate-btn').addEventListener('click',rotateItem);$('auto-pack-btn').addEventListener('click',autoPack);$('discard-item-btn').addEventListener('click',discardSelected);$('cancel-pending-btn').addEventListener('click',cancelPending);$('modal-x').addEventListener('click',hideModal);$('modal-backdrop').addEventListener('click',e=>{if(e.target===$('modal-backdrop'))hideModal();});document.addEventListener('keydown',e=>{if(['INPUT','TEXTAREA','SELECT'].includes(e.target?.tagName))return;const clearOverlay=$('modal-backdrop').hidden&&$('start-screen').hidden&&!activeDrawer;if(clearOverlay&&current()?.phase==='battle'){if(['1','2','3'].includes(e.key)){e.preventDefault();usePotion(Number(e.key)-1);return;}if(e.code==='Space'||e.key===' '){e.preventDefault();toggleBattlePause();return;}if(e.key.toLowerCase()==='s'||e.key.toLowerCase()==='f'){toggleBattleSpeed();return;}}if(e.key.toLowerCase()==='r'&&$('modal-backdrop').hidden&&$('start-screen').hidden)rotateItem();if(e.key==='Escape'){if(activeDrawer)closeDrawer();else if(!$('modal-backdrop').hidden)hideModal();else if(state.pending&&['reward','treasure','shop'].includes(state.pendingSource?.type))cancelPending();}});document.querySelectorAll('[data-upgrade]').forEach(b=>b.addEventListener('click',()=>upgrade(b.dataset.upgrade)));
 const grid=$('bag-grid');
 const clearPreview=()=>{grid.querySelectorAll('.bag-cell').forEach(c=>c.classList.remove('valid','invalid','dir-preview','dir-preview-hit'));grid.querySelectorAll('.preview-link,.dir-preview-partner').forEach(c=>c.classList.remove('preview-link','dir-preview-partner'));$('placement-preview').hidden=true;};
 let dragGhostEl=null;
 const removeDragGhost=()=>{if(dragGhostEl){dragGhostEl.remove();dragGhostEl=null;}};
 const updateDragGhost=(e,d,it)=>{if(!d.isTouch)return;if(!dragGhostEl){dragGhostEl=document.createElement('div');dragGhostEl.className='bag-drag-ghost';const img=itemImage(it.id);dragGhostEl.innerHTML=img?`<img src="${img}" alt="">`:`<span>${itemDef(it.id).icon}</span>`;dragGhostEl.style.width=Math.max(40,d.w||48)+'px';dragGhostEl.style.height=Math.max(40,d.h||48)+'px';document.body.appendChild(dragGhostEl);}dragGhostEl.style.transform=`translate3d(${Math.round(e.clientX-d.offsetX)}px,${Math.round(e.clientY-d.offsetY-(d.touchLiftY||0))}px,0)`;};
 const coords=(e,d)=>{const f=grid.querySelector('.bag-cell').getBoundingClientRect(),g=parseFloat(getComputedStyle(grid).columnGap)||4;return [Math.round((e.clientX-(d?.offsetX||0)-f.left)/(f.width+g)),Math.round((e.clientY-(d?.offsetY||0)-(d?.touchLiftY||0)-f.top)/(f.height+g))];};
 const preview=(it,x,y)=>{clearPreview();const ok=canPlace(it,x,y,current().items,it.uid);for(const [dx,dy] of shapeOf(it)){const c=grid.querySelector(`[data-x="${x+dx}"][data-y="${y+dy}"]`);if(c)c.classList.add(ok?'valid':'invalid');}const panel=$('placement-preview');panel.hidden=false;if(!ok){panel.textContent='Không đủ ô tại vị trí này';panel.classList.add('invalid-preview');return false;}panel.classList.remove('invalid-preview');const r=current(),placed={...it,x,y},items=r.items.filter(i=>i.uid!==it.uid).concat(placed),fLinks=fusionLinks(items).filter(l=>l.a.uid===it.uid||l.b.uid===it.uid);for(const l of fLinks){const uid=l.a.uid===it.uid?l.b.uid:l.a.uid;grid.querySelector(`[data-uid="${uid}"]`)?.classList.add('preview-link');}const hastePartners=items.filter(o=>o.uid!==it.uid&&adjacent(placed,o)&&((ACTIVE[placed.id]?.haste&&ACTIVE[o.id])||(ACTIVE[o.id]?.haste&&ACTIVE[placed.id])));for(const o of hastePartners)grid.querySelector(`[data-uid="${o.uid}"]`)?.classList.add('preview-link');paintDirection(grid,placed,items,true);const msgs=[...(DIRECTION_LINKS[placed.id]?[directionLabel(placed)+(directionMatches(placed,items).length?' · Đã nối':' · Chưa nối')]:[]),...(pocketInfo(r,placed)?[pocketInfo(r,placed)]:[]),...fLinks.map(l=>'✦ Chờ ghép đồ sau trận: '+resultName(l.recipeIndex)),...(hastePartners.length?['⚡ Thúc tốc cùng '+hastePartners.map(o=>itemDef(o.id).name).join(', ')]:[])];panel.textContent=msgs.length?msgs.join(' · '):'Vị trí hợp lệ (chưa tạo cặp ghép đồ tại ô này)';return true;};
 grid.addEventListener('pointerdown',e=>{const el=e.target.closest('.shape-cell')?.closest('.bag-item');if(!el||!e.isPrimary||e.button!==0||['battle','defeat','victory'].includes(current().phase))return;const it=current().items.find(x=>x.uid===el.dataset.uid);if(!it)return;const rect=el.getBoundingClientRect(),isTouch=e.pointerType==='touch';state.drag={uid:it.uid,pointerId:e.pointerId,startX:e.clientX,startY:e.clientY,offsetX:e.clientX-rect.left,offsetY:e.clientY-rect.top,w:rect.width,h:rect.height,isTouch,touchLiftY:isTouch?Math.round(Math.max(46,rect.height*.72)):0,active:false};grid.setPointerCapture?.(e.pointerId);});
 grid.addEventListener('pointermove',e=>{const d=state.drag;if(d&&d.pointerId===e.pointerId){if(Math.hypot(e.clientX-d.startX,e.clientY-d.startY)>5)d.active=true;if(!d.active)return;const it=current().items.find(i=>i.uid===d.uid);if(it){const [x,y]=coords(e,d);preview(it,x,y);updateDragGhost(e,d,it);grid.querySelector(`[data-uid="${it.uid}"]`)?.classList.add('dragging');}return;}const cell=e.target.closest('.bag-cell'),it=state.pending||selectedGear();if(cell&&it&&!['battle','defeat','victory'].includes(current().phase))preview(it,+cell.dataset.x,+cell.dataset.y);else clearPreview();});
 grid.addEventListener('pointerup',e=>{const d=state.drag;if(!d||d.pointerId!==e.pointerId)return;state.drag=null;removeDragGhost();const it=current().items.find(x=>x.uid===d.uid);if(grid.hasPointerCapture?.(e.pointerId))grid.releasePointerCapture(e.pointerId);if(['battle','defeat','victory'].includes(current().phase)){clearPreview();render();return;}if(d.active&&it){const tray=$('reserve-panel'),tr=tray?.getBoundingClientRect?.();if(tr&&e.clientX>=tr.left&&e.clientX<=tr.right&&e.clientY>=tr.top&&e.clientY<=tr.bottom){clearPreview();storeGear(it.uid);state.suppressClick=true;setTimeout(()=>state.suppressClick=false,100);return;}const [x,y]=coords(e,d);if(canPlace(it,x,y,current().items,it.uid)){it.x=x;it.y=y;state.selected=it.uid;playCue('place');save();toast('Đã đổi vị trí vật phẩm.');}else toast('Không thể đặt vật phẩm tại đây.');}else if(it)state.selected=it.uid;state.suppressClick=true;clearPreview();render();setTimeout(()=>state.suppressClick=false,100);});
 const cancelDrag=()=>{state.drag=null;removeDragGhost();clearPreview();grid.querySelectorAll('.dragging').forEach(el=>el.classList.remove('dragging'));};grid.addEventListener('pointercancel',cancelDrag);grid.addEventListener('lostpointercapture',cancelDrag);grid.addEventListener('pointerleave',()=>{if(!state.drag)clearPreview();});
 $('reserve-prev').onclick=()=>{reservePage--;renderReserve();};$('reserve-next').onclick=()=>{reservePage++;renderReserve();};$('reserve-store').onclick=()=>{if(state.pending)storePending();else if(state.selected)storeGear(state.selected);};$('reserve-equip').onclick=()=>equipReserveAuto(state.selected);$('clear-selection-btn').onclick=()=>{state.selected=null;renderBag();renderItemDetail();};if($('lock-fuse-btn'))$('lock-fuse-btn').onclick=toggleLockFuse;
 $('room-jump').onclick=()=>{
 const bag=document.querySelector('.bp-inventory-zone');
 const dest=bag.getBoundingClientRect().top < 0||state.pending?bag:$('activity-panel');
 dest.scrollIntoView({block:'start',behavior:'instant'});
 };
 const jump=sel=>document.querySelector(sel)?.scrollIntoView({block:'start',behavior:matchMedia('(prefers-reduced-motion: reduce)').matches?'instant':'smooth'});
 if($('toggle-map-btn'))$('toggle-map-btn').onclick=()=>{const r=current();if(!r||r.phase==='battle')return;if(r.phase==='map'){uiSceneOverride=null;}else{uiSceneOverride=(document.body.dataset.scene==='map'?null:'map');}syncScene();};
 if($('toggle-bag-btn'))$('toggle-bag-btn').onclick=()=>{const r=current();if(!r||r.phase!=='map')return;uiSceneOverride=(document.body.dataset.scene==='room'?null:'room');syncScene();};
 document.querySelectorAll('[data-drawer]').forEach(b=>b.addEventListener('click',()=>openDrawer(b.dataset.drawer)));
 if($('drawer-close'))$('drawer-close').onclick=closeDrawer;
 if($('drawer-backdrop'))$('drawer-backdrop').addEventListener('click',e=>{if(e.target===$('drawer-backdrop'))closeDrawer();});
 if($('synergy-open-forge-btn'))$('synergy-open-forge-btn').onclick=forgeMenu;
 $('nav-map').onclick=()=>{setLeftTab('map');jump('.left-column');};
 $('nav-action').onclick=()=>{setLeftTab('activity');jump('.left-column');};
 $('nav-bag').onclick=()=>{setRightTab('bag');jump('.right-column');};
 $('nav-cult').onclick=()=>{setRightTab('dao');jump('.right-column');};

}
const fresh=!load();if(fresh){state.setupPending=true;state.meta={dao:0,atkBonus:0,hpBonus:0,skills:{},maxFloor:1,lastHeirloom:null,runs:0,best:0};newRun(true,'sword');}bind();render();showStartScreen();let resizeTimer;window.addEventListener('resize',()=>{clearTimeout(resizeTimer);resizeTimer=setTimeout(()=>{if(!state.drag&&current())syncScene();},120);});
})();