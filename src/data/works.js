// Nguồn: OpenAlex, lọc theo ORCID 0000-0003-4702-3157, lấy ngày 23/12/2026.
// Mỗi dòng: id | năm | số trích dẫn | chủ đề | DOI | tạp chí | tên bài | tác giả | id các công trình trong danh mục mà bài này trích dẫn
// Chủ đề được xếp thủ công theo tên bài.
const RAW = String.raw`
2080711795|2005|18|spec|10.1016/j.jms.2005.07.013|Journal of Molecular Spectroscopy|New observation and analysis of the E(4)¹Σ⁺ state in NaLi|BANG;WJ;PK|
2124037953|2006|0|spec||Optica Applicata|Investigation of a highly excited electronic ¹Π state of NaLi molecule|BANG;AG;WJ;PK;Houssam Salami|2080711795
2074961460|2007|16|spec|10.1016/j.cplett.2007.04.069|Chemical Physics Letters|First observation of the 3¹Π and 4¹Π states of NaLi molecule|BANG;AG;WJ;PK|2080711795
2074186742|2008|11|spec|10.1016/j.optmat.2007.09.015|Optical Materials|Spectroscopy of mixed alkali dimers by the polarisation labelling technique: Application to NaLi and NaRb molecules|BANG;AG;WJ;PK|2074961460
72576233|2009|12|spec|10.1063/1.3095678|The Journal of Chemical Physics|Polarization labeling spectroscopy of highly excited ¹Π and ¹Σ⁺ states in NaLi|BANG;AG;WJ;PK|2074961460,2080711795
2328406095|2010|0|spec|10.12921/cmst.2010.si.02.17-20|Computational Methods in Science and Technology|Calculation of Vibrational Intensity Distribution for the 4¹Π → 1¹Σ⁺ Band System of NaLi|DUNG;KHOA;TRUNG;BANG|2074961460
2014493203|2011|1|spec|10.15625/0868-3166/21/4/202|Communications in Physics|Polarization Labelling Spectroscopy for NaLi|DUNG;KHOA;BANG;TRONG|
2015976962|2012|0|spec|10.15625/0868-3166/20/2/2178|Communications in Physics|Intensity Distribution of the 3¹Π–1¹Σ⁺ Band System of NaLi|SAU;KHOA;BANG|2074961460
2046054506|2013|1|spec|10.15625/0868-3166/23/2/2781|Communications in Physics|Molecular Constants of the 2¹Π State of NaLi Molecule|DUNG;TRUNG;KHOA;BANG|2014493203
2026629376|2013|0|eit|10.15625/0868-3166/23/2/3015|Communications in Physics|Electromagnetically Induced Transparency in the Five-level Scheme of Cold ⁸⁵Rb Atomic Vapour|Bui Thi Hong Hai;DOAI;SON;KHOA;BANG;TRONG;PHUONG;TANH|
2070045036|2013|6|spec|10.1016/j.cplett.2013.09.003|Chemical Physics Letters|Polarisation labelling spectroscopy of the D¹Π state in Na⁷Li molecule|BANG;KHOA;DUNG;Jacek Szczepkowski;WJ;PK;Asen Pashov|72576233,2074186742,2074961460,2080711795
2068415548|2014|43|eit|10.1016/j.ijleo.2014.01.080|Optik|Electromagnetically induced transparency in five-level cascade scheme of ⁸⁵Rb atoms: An analytical approach|DOAI;TRONG;KHOA;BANG|
2019495703|2014|71|kerr|10.1364/josab.31.001330|Journal of the Optical Society of America B|Enhancement of self-Kerr nonlinearity via electromagnetically induced transparency in a five-level cascade system: an analytical approach|KHOA;DOAI;SON;BANG|
1972614167|2014|7|kerr|10.15625/0868-3166/24/3/3915|Communications in Physics|EIT enhanced self-Kerr nonlinearity in the three-level lambda system under Doppler broadening|KHOA;DOAI;TRONG;Tran Manh Cuong;SAU;BANG;MANH|2068415548
2031262319|2015|37|kerr|10.1088/0031-8949/90/4/045502|Physica Scripta|EIT enhanced self-Kerr nonlinearity in the three-level lambda system under Doppler broadening|DOAI;KHOA;BANG|2019495703
2263311335|2016|36|eit|10.1088/0031-8949/91/3/035401|Physica Scripta|Electromagnetically induced transparency in a five-level cascade system under Doppler broadening: an analytical approach|KHOA;TRONG;DOAI;BANG|2019495703,2031262319,2068415548
2328383628|2016|35|bist|10.1364/josab.33.000735|Journal of the Optical Society of America B|Optical bistability in a five-level cascade EIT medium: an analytical approach|KHOA;DOAI;MANH;TRUNG;THUAN;DUNG;BANG|2019495703,2068415548,2263311335
2515255948|2016|1|bist|10.15625/0868-3166/26/1/8213|Communications in Physics|Controlling Optical Bistability in a Five-level Cascade EIT Medium|THUAN;Ta Tram Anh;TRUNG;DUNG;NGA;KHOA;DOAI;BANG;AI|2019495703,2068415548,2328383628
4248805132|2016|13|pulse|10.4302/plp.2016.3.05|Photonics Letters of Poland|Propagation of a laser pulse in a three-level cascade atomic medium under conditions of electromagnetically induced transparency|BANG;DONG;DOAI;SAU;KHOA|2019495703,2031262319,2068415548
2553637744|2016|40|pulse|10.1016/j.ijleo.2016.11.106|Optik|Propagation of laser pulse in a three-level cascade inhomogeneously broadened medium under electromagnetically induced transparency conditions|KHOA;DONG;DOAI;BANG|2019495703,2031262319,2263311335,2328383628
2617975120|2017|35|eit|10.1364/josab.34.001255|Journal of the Optical Society of America B|Measurement of dispersive profile of a multiwindow electromagnetically induced transparency spectrum in a Doppler-broadened atomic medium|KHOA;TRUNG;THUAN;DOAI;BANG|2019495703,2031262319,2068415548,2263311335,2328383628
2798163155|2018|4|bist|10.1155/2018/7260960|International Journal of Optics|Optical Bistability in a Controllable Giant Self-Kerr Nonlinear Gaseous Medium under Electromagnetically Induced Transparency and Doppler Broadening|PHUONG;DOAI;KHOA;BANG|2019495703,2031262319,2068415548,2263311335,2328383628,2617975120
2811122917|2018|19|pulse|10.1016/j.ijleo.2018.06.148|Optik|Manipulating multi-frequency light in a five-level cascade EIT medium under Doppler broadening|TANH;DOAI;SON;BANG|2019495703,2031262319,2068415548,2263311335,2328383628,2553637744,2617975120
2883547527|2018|4|bist|10.15625/0868-3166/28/2/12541|Communications in Physics|A Comparative Study of Optical Bistability in Three-Level EIT Configurations|DOAI;PHUONG;TANH;SON;KHOA;SAU;BANG|2019495703,2031262319,2068415548,2263311335,2617975120
2915755482|2019|7|edu|10.1119/1.5092477|The Physics Teacher|A Low-Cost Experimental Kit for Teaching Wave Optics Based on the CDIO Approach|KHOA;BANG|
2945701403|2019|39|switch|10.1364/ao.58.004192|Applied Optics|Optical switching and bistability in a degenerated two-level atomic medium under an external magnetic field|DONG;NGA;BANG|2019495703,2031262319,2068415548,2263311335,2328383628,2553637744,2617975120
4297840815|2019|0|eit|10.56824/vujs.2019nt09|Vinh University Journal of Science|Influences of polarization and relative phase of laser fields on the optical properties of three-level cascade atomic medium|MANH;BANG;Le Thi Hong Hieu;DOAI|2031262319,2553637744
2969727399|2019|12|pulse|10.1088/0253-6102/71/8/947|Communications in Theoretical Physics|Comparative Study of Light Manipulation in Three-Level Systems Via Spontaneously Generated Coherence and Relative Phase of Laser Fields|BANG;MANH;DUNG;DOAI|2019495703,2031262319,2068415548,2263311335,2328383628,2553637744,2617975120,2811122917
4297805695|2019|0|pulse|10.56824/vujs.2019nt12|Vinh University Journal of Science|Propagation of a laser pulse under electromagnetically induced transparency conditions|NGA;Pham Thi Ngoc Tuyet;DOAI;BANG;KHOA;PHUONG;DONG|2019495703,2553637744,2945701403
2951243775|2019|29|switch|10.1088/1402-4896/ab2a7d|Physica Scripta|Controllable optical switching in a closed-loop three-level lambda system|DONG;BANG|2019495703,2031262319,2068415548,2328383628,2553637744,2617975120,4248805132
2996371196|2019|4|kerr|10.1142/s0218863519500310|Journal of Nonlinear Optical Physics & Materials|Influence of Doppler broadening on cross-Kerr nonlinearity in a four-level inverted-Y system: An analytical approach|BANG;KHOA;THUYAN;SAU;SON;DOAI|2019495703,2031262319
2975457330|2019|15|kerr|10.1364/josab.36.002856|Journal of the Optical Society of America B|Manipulating giant cross-Kerr nonlinearity at multiple frequencies in an atomic gaseous medium|DOAI;THUYAN;KHOA;SAU;BANG|2019495703,2031262319,2068415548,2263311335,2328383628,2617975120,2811122917
2981619793|2019|15|kerr|10.1364/josab.36.003151|Journal of the Optical Society of America B|Effect of Doppler broadening on giant self-Kerr nonlinearity in a five-level ladder-type system|BANG;KHOA;SON;DOAI|2019495703,2068415548,2328383628,2617975120
3000036874|2020|16|kerr|10.1016/j.physleta.2020.126234|Physics Letters A|Controlling self-Kerr nonlinearity with an external magnetic field in a degenerate two-level inhomogeneously broadened medium|BANG;KHOA;DOAI|2019495703,2945701403,2975457330,2981619793
3081093400|2020|9|eit|10.1088/1402-4896/abb255|Physica Scripta|Modifying optical properties of three-level V-type atomic medium by varying external magnetic field|BANG;DOAI|2019495703,2068415548,2328383628,2981619793,2996371196,3000036874
3159297158|2021|16|switch|10.1007/s12043-020-02068-8|Pramana|Microwave-assisted all-optical switching in a four-level atomic system|TANH;THANH;BANG;DONG|2019495703,2553637744,2945701403
3163178732|2021|13|pulse|10.4302/plp.v13i1.1076|Photonics Letters of Poland|Subluminal and superluminal light pulse propagation under external magnetic field in a vee-type three-level atomic medium|THANH;TANH;HIEN;DONG;Nguyen Xuan Hao;KHOA;BANG|2019495703,2328383628,2553637744,2945701403
4297754406|2021|0|eit|10.56824/vujs.2020nt35|Vinh University Journal of Science|Dispersion spectrum of EIT effect in the gaseous Rubidium 85 in the presence of Doppler broadening|AI;TRANG;TRUNG;NGA;Trinh Ngoc Hoang;DOAI;PHU;KHOA;BANG|2328383628,2617975120,2945701403
3162154693|2021|2|kerr|10.4302/plp.v13i1.1081|Photonics Letters of Poland|Giant cross-Kerr nonlinearity in a four-level Y-type atomic system|PHU;BANG;DOAI|2969727399
4206006758|2021|1|bist|10.37569/dalatuniversity.11.4.872(2021)|Dalat University Journal of Science|Optical bistability in a degenerate two-level EIT medium under the influence of an external magnetic field: An analytical approach|PHUONG;KHOA;BANG;THANH;TANH;HIEN;DONG|2945701403,2951243775,3159297158
4250906032|2021|1|kerr|10.4302/plp.v13i3.1084|Photonics Letters of Poland|Giant cross-Kerr nonlinearity in a four-level Y-type atomic system|TANH;BANG;DOAI|2019495703,2068415548,2263311335,2328383628,2617975120,2975457330
3204822082|2021|2|nri|10.1140/epjd/s10053-021-00275-5|The European Physical Journal D|Controlling negative refractive index of degenerated three-level Λ-type system by external light and magnetic fields|BANG;DOAI|3000036874,3081093400,3162154693
3203909645|2021|9|kerr|10.1088/1674-1056/ac2d19|Chinese Physics B|An analytical model for cross-Kerr nonlinearity in a four-level N-type atomic system with Doppler broadening|KHOA;BANG;THUYAN;PHU;DOAI|2019495703,2975457330,2981619793
3206123926|2021|5|nri|10.1109/jphot.2021.3119985|IEEE Photonics Journal|Negative Refractive Index in an Inhomogeneously Broadened Four-Level Inverted-Y Atomic Medium|BANG;PHU;SAU;Nguyen Cong;DOAI|2263311335,2553637744,2617975120,2811122917,2981619793,3000036874
4200019133|2021|23|switch|10.1016/j.optcom.2021.127731|Optics Communications|All-optical switching via spontaneously generated coherence, relative phase and incoherent pumping in a V-type three-level system|DONG;BANG;KHOA;DOAI|2019495703,2328383628,2553637744,2945701403,2951243775,2969727399,3000036874,3159297158
4200384603|2022|7|nri|10.1088/1402-4896/ac437a|Physica Scripta|Negative refractive index in a Doppler broadened three-level Λ-type atomic medium|AI;BANG;DOAI|2263311335,2553637744,2617975120,2811122917,2981619793,3000036874
4226307278|2022|16|switch|10.1007/s11082-022-03530-0|Optical and Quantum Electronics|All-optical switching in a medium of a four-level vee-cascade atomic medium|KHOA;AI;DONG;DOAI;BANG|2019495703,2068415548,2263311335,2553637744,2617975120,2811122917,2945701403,2951243775,2975457330
4309046267|2022|8|switch|10.1140/epjd/s10053-022-00540-1|The European Physical Journal D|Phase control of all-optical switching based on spontaneously generated coherence in a three-level Λ-type atomic system|HIEN;TANH;BANG;KHOA;DOAI;QUANG;DONG|2553637744,2945701403,2951243775,3159297158,4200019133,4226307278,4248805132
4313656411|2023|8|pulse|10.1007/s11082-022-04521-x|Optical and Quantum Electronics|Slow light amplification in a three-level cascade-type system via spontaneously generated coherence and incoherent pumping|MANH;BANG;PHU;DONG;HIEN;DOAI|2969727399,4200019133
4322762664|2023|6|pulse|10.1088/1402-4896/acc0ab|Physica Scripta|Influence of spontaneously generated coherence on absorption, dispersion, and group index in a five-level cascade atomic system|MANH;BANG;PHU;KHOA;Nguyen Thi Ngan;Bui Thu Huyen;DOAI|2068415548,2263311335,2328383628,2617975120,2969727399,2975457330,4200019133,4313656411
4324141346|2023|14|switch|10.1016/j.physleta.2023.128765|Physics Letters A|Controlling optical switching by an external magnetic field in a degenerate vee-type atomic medium|DONG;THANH;HIEN;NGA;BANG|2553637744,2945701403,2951243775,3000036874,3159297158,4200019133,4226307278,4248805132
4386723895|2023|3|switch|10.1007/s11082-023-05235-4|Optical and Quantum Electronics|All optical switching in a three-level V-type atomic medium based on electromagnetically induced transparency|DONG;BANG;DOAI;NGA|2019495703,2553637744,2617975120,2883547527,2945701403,2951243775,3159297158,4248805132
4389215976|2023|23|switch|10.1016/j.chaos.2023.114304|Chaos, Solitons & Fractals|Dynamics of twin pulse propagation and dual-optical switching in a Λ + Ξ atomic medium|DONG;HIEN;BANG;DOAI|2553637744,2945701403,2951243775,3159297158,3163178732,4200019133,4226307278,4248805132,4309046267,4324141346
4390410871|2023|0|switch|10.56824/vujs.2023a118|Vinh University Journal of Science|Influence of spontaneously generated coherence and related phase on an all-optical switching in a three-level ladder-type system with incoherent pumping|NGA;BANG;Le Thi Dung;DONG;Trang Huynh Dang Khoa;HIEN|2553637744,4200019133
4390981178|2024|11|kerr|10.1038/s41598-023-51134-9|Scientific Reports|Colossal Kerr nonlinearity without absorption in a five-level atomic medium|BANG;DOAI|2019495703,2068415548,2328383628,2617975120,2969727399,2975457330,2981619793,3081093400,4322762664
4392544801|2024|5|nri|10.1364/josab.517939|Journal of the Optical Society of America B|Multiple electromagnetically induced grating in the ⁸⁵Rb five-level atomic medium|QANH;BANG;Ha Thi Quynh Anh;Truong Chu Van Anh;Ngo Thi Tuyet;Nguyen Thi Trang Nhung;Trinh Thi Nhu;Le Tra My;Le Thi Minh Huyen;Ngo Tien Hung;DOAI|2019495703,2068415548,2328383628
4396601658|2024|3|pulse|10.1088/2040-8986/ad4728|Journal of Optics|Switching between slow light and fast light by static magnetic field in a degenerate four-level atomic system at room temperature|PHU;BANG;NGA;DOAI|2811122917,2969727399,3162154693,4313656411,4322762664
4401249913|2024|6|pulse|10.1364/ol.532112|Optics Letters|Observation of giant group index in a multi-level ⁸⁵Rb atomic medium at room temperature|BANG;AI;SON;THUAN;NGA;QUANG;KHOA;TRUNG;TRANG;DOAI|2068415548,2263311335,2617975120,2811122917
4401645429|2024|4|bist|10.1038/s41598-024-68891-w|Scientific Reports|Two-channel optical bistability and multistability in a degenerate four-level atomic medium under a static magnetic field|HIEN;Nguyen Linh Dan;BANG;KHOA;PHU;Nguyen Thi Lan Anh;Mai Thi Thu Huong;Luong Thi Cam Nhung;Tran Thi Truc Linh;Le Thi Thuy;Nguyen Thi Yen Chau;MANH;DOAI|2883547527,2945701403,3000036874,3081093400,4389215976
4401976194|2024|4|nri|10.1007/s00340-024-08301-1|Applied Physics B|Influence of external magnetic field on electromagnetically induced grating in a degenerate two-level atomic medium|BANG;NGA;QUANG;AI;THUAN;HIEN;DONG;DOAI|2945701403,3000036874,3081093400
4402631469|2024|1|nri|10.1088/2040-8986/ad7d19|Journal of Optics|Electromagnetically induced grating via amplitude and phase modulations in a three-level V-type atomic medium|HIEN;BANG;Bui Van Cuong;QANH;KHOA;NGA;DONG;TANH;AI;THUAN;MANH;DOAI|4392544801,4401976194
4405094089|2024|8|kerr|10.1016/j.chaos.2024.115870|Chaos, Solitons & Fractals|Variable Kerr nonlinearity and optical bistability of a four-level lambda atomic medium|NGA;BANG;PHU;DONG;HIEN;AI;DOAI|2019495703,2068415548,2328383628,2617975120,2883547527,2969727399,4389215976,4390981178,4401645429
4409327174|2025|3|pulse|10.1109/lpt.2025.3559511|IEEE Photonics Technology Letters|Static Magnetic Field Swaps Slow and Fast Light in a V-Type Degenerate Media|DONG;THANH;BANG;DOAI|3163178732,4226307278,4324141346
4411298295|2025|3|pulse|10.1016/j.chaos.2025.116729|Chaos, Solitons & Fractals|Influence of nonlinearity and Doppler effect on group index in a four-level tripod atom system|BANG;MANH;NGA;PHU;DONG;AI;DOAI|2263311335,2617975120,2811122917,2981619793,3081093400,4389215976,4390981178,4396601658,4401249913,4405094089
4412553093|2025|5|switch|10.1016/j.chaos.2025.116914|Chaos, Solitons & Fractals|Knob of adjusting switching and optical multistability by static magnetic field under the relative phase in a V-type degenerate medium|DONG;BANG;DOAI;NGA|2945701403,4200019133,4324141346,4389215976,4405094089
4412608257|2025|0|pulse|10.1007/s11082-025-08340-8|Optical and Quantum Electronics|Two-channel pulse propagation in a tripod four-level atomic medium|HIEN;TANH;THANH;BANG;DOAI;Nguyen Van Tam;DONG|2553637744,2969727399,3159297158,3163178732,4389215976
7133352610|2026|1|switch|10.1016/j.chaos.2026.118135|Chaos, Solitons & Fractals|Light controlling light in a four-level N-type atomic system|BANG;QUANG;PHU;AI;DONG;TANH;DOAI|2553637744,3081093400,4322762664,4386723895,4389215976,4390981178,4396601658,4401249913,4401645429,4405094089,4409327174
7135077844|2026|1|eit|10.1016/j.jqsrt.2026.109909|Journal of Quantitative Spectroscopy and Radiative Transfer|Quantum control of optical properties in a five-level ladder ⁸⁷Rb atom: Theory and experiment|QUANG;AI;THUAN;BANG;KHOA;NGA;DOAI|2617975120,4401249913
7163690663|2026|0|eit|10.1038/s41598-025-29380-w|Scientific Reports|Optical response in six-level ⁸⁵Rb and ⁸⁷Rb atomic media|LQTRUNG;Hoang Bich Ngoc;Nguyen Thanh An;Ho Nguyen An;Dang Khanh Huyen;BANG;Hoang Dinh Hai;DOAI|2068415548,2263311335,2617975120,2811122917,4401249913,4411298295
7213514204|2026|0|eit|10.1088/1402-4896/aea93c|Physica Scripta|Electromagnetically induced transparency in five-level configurations under Doppler broadening|AI;QANH;QUANG;LQTRUNG;BANG;NGA;KHOA;TRANG;MANH;HIEN;Thai Van Thanh;DOAI|2068415548,2263311335,2617975120,4390981178,4401249913,4401645429,4411298295,7133352610,7135077844
7225324166|2026|0|pulse|10.1088/1402-4896/aebe7a|Physica Scripta|Zeeman-tunable slow–fast light and group-delay control via effective cross-damping in Doppler-broadened Rb vapor|DOAI;BANG;DONG;MANH|4313656411,4322762664,4409327174,4411298295
`;

// Các cách viết khác nhau của cùng một tên đã được gộp lại.
const NAMES = {
  BANG: 'Nguyen Huy Bang', KHOA: 'Dinh Xuan Khoa', DOAI: 'Le Van Doai', DONG: 'Hoang Minh Dong',
  WJ: 'W. Jastrzębski', PK: 'Paweł Kowalczyk', AG: 'Anna Grochola', DUNG: 'Nguyen Tien Dung',
  TRUNG: 'Le Canh Trung', TRONG: 'Pham Van Trong', SAU: 'Vu Ngoc Sau', SON: 'Doan Hoai Son',
  PHUONG: 'Le Thi Minh Phuong', TANH: 'Nguyen Tuan Anh', MANH: 'Le Nguyen Mai Anh', THUAN: 'Phan Van Thuan',
  NGA: 'Luong Thi Yen Nga', AI: 'Nguyen Van Ai', THUYAN: 'Nguyen Le Thuy An', THANH: 'Thai Doan Thanh',
  HIEN: 'Nguyen Thi Thu Hien', TRANG: 'Do Mai Trang', PHU: 'Nguyen Van Phu', QUANG: 'Ho Hai Quang',
  QANH: 'Nguyen Thi Quynh Anh', LQTRUNG: 'Le Quang Trung',
};

export const OWNER = NAMES.BANG;
export const ORCID = '0000-0003-4702-3157';
export const RETRIEVED = '23/12/2026';

export const TOPICS = {
  spec: { name: 'Phổ phân tử NaLi', color: '#7a4fc4' },
  eit: { name: 'Trong suốt cảm ứng điện từ', color: '#2563d9' },
  kerr: { name: 'Phi tuyến Kerr', color: '#0b8a8f' },
  bist: { name: 'Lưỡng ổn định quang', color: '#3d8b2f' },
  switch: { name: 'Chuyển mạch quang', color: '#c98a00' },
  pulse: { name: 'Lan truyền xung, ánh sáng chậm', color: '#d9531e' },
  nri: { name: 'Chiết suất âm, cách tử cảm ứng', color: '#c2255c' },
  edu: { name: 'Dạy học quang học', color: '#64748b' },
};

export const works = RAW.trim().split('\n').map((line) => {
  const [id, year, cited, topic, doi, venue, title, authors, refs] = line.split('|');
  return {
    id, year: +year, cited: +cited, topic, doi, venue, title,
    authors: authors.split(';').map((a) => NAMES[a] ?? a),
    refs: refs ? refs.split(',') : [],
    url: doi ? `https://doi.org/${doi}` : `https://openalex.org/W${id}`,
  };
});
