// Between Takes. The build inserts local filenames, decoded lengths and content IDs.
'use strict';
const ROOT = self.registration.scope;
const PREFIX = 'between-takes-offline:' + new URL(ROOT).pathname + ':';
const CACHE = PREFIX + '853be63c1eb3448a';
const BOOK = new Map(([["index.html",15715,"810393499056ceef"],
["manifest.webmanifest",714,"33aa42b44bdfc4dd"],
["install.js",9272,"b1bcc90ec633beff"],
["install.css",7217,"a3397fdf9fd03534"],
["icons/apple-touch-icon.png",22497,"d7dac0b510832ddd"],
["icons/icon-192.png",24101,"bad17f1255c39334"],
["icons/icon-512.png",73128,"1690e7f177557c9b"],
["icons/maskable-512.png",80932,"a08eb1e15392121f"],
["icons/favicon.png",4360,"98415d965c95a082"],
["media/alley.0b7433c777bb0ad8.jpg",271535,"0b7433c777bb0ad8"],
["media/beach.689546dcbc078b9a.jpg",197494,"689546dcbc078b9a"],
["media/blossom.dbb02768eb5f362b.jpg",126128,"dbb02768eb5f362b"],
["media/books.94c09b083ca8bc95.jpg",245385,"94c09b083ca8bc95"],
["media/booth.96544e0e653332de.jpg",186268,"96544e0e653332de"],
["media/chiangmai.62cbdf733beba2d7.jpg",119394,"62cbdf733beba2d7"],
["media/cinema.07c1f02cd181384f.jpg",186110,"07c1f02cd181384f"],
["media/cormorant-garamond-italic.113f4a4b95d58cc7.woff2",22640,"113f4a4b95d58cc7"],
["media/cormorant-garamond-normal.27a5deff170b7eba.woff2",21908,"27a5deff170b7eba"],
["media/cover.5ffd8e8b90cbc500.jpg",575570,"5ffd8e8b90cbc500"],
["media/dawn.7e5a3c89e4b7ab9c.jpg",99008,"7e5a3c89e4b7ab9c"],
["media/doy.86dbfc58ead11dbb.jpg",168880,"86dbfc58ead11dbb"],
["media/doy2.685db7f7ef70e011.jpg",202055,"685db7f7ef70e011"],
["media/doy3.7660dce3009c1764.jpg",177604,"7660dce3009c1764"],
["media/doy4.2b5a653bcf331dfa.jpg",116626,"2b5a653bcf331dfa"],
["media/drama.29ecc0fef62cf16b.mp3",1152428,"29ecc0fef62cf16b"],
["media/f1a.20ecad25f0a6da7c.jpg",58982,"20ecad25f0a6da7c"],
["media/f1b.81ac8d616f44f57c.jpg",62749,"81ac8d616f44f57c"],
["media/f1c.578aa97227cb83c1.jpg",72300,"578aa97227cb83c1"],
["media/f2a.19f03e92fa8eaf39.jpg",55293,"19f03e92fa8eaf39"],
["media/f2b.edec9b3c19bae6bc.jpg",60008,"edec9b3c19bae6bc"],
["media/f2c.1b1d420ccd54ac1b.jpg",76189,"1b1d420ccd54ac1b"],
["media/f3a.cd3f2089ca24ad5a.jpg",70054,"cd3f2089ca24ad5a"],
["media/f3b.aa50b5e3fa02af76.jpg",73922,"aa50b5e3fa02af76"],
["media/f3c.59ce5b6ff7083c11.jpg",84166,"59ce5b6ff7083c11"],
["media/falling0.7b12e46d89de892f.jpg",352008,"7b12e46d89de892f"],
["media/falling1.25d902b621926c76.jpg",398132,"25d902b621926c76"],
["media/falling2.8bae65d7d54bf632.jpg",345566,"8bae65d7d54bf632"],
["media/flowers.a4c71652b49068cf.jpg",259522,"a4c71652b49068cf"],
["media/fx_buzz.fda1f895358fb510.mp3",17285,"fda1f895358fb510"],
["media/fx_case.202db321b1a9d168.mp3",50512,"202db321b1a9d168"],
["media/fx_chime.e0de264f176e823a.mp3",37138,"e0de264f176e823a"],
["media/fx_chirp.6b2bf01dabe251d5.mp3",9709,"6b2bf01dabe251d5"],
["media/fx_click.618d36f3ace6d35b.mp3",6575,"618d36f3ace6d35b"],
["media/fx_coat.3410439761bdf17f.mp3",21254,"3410439761bdf17f"],
["media/fx_crowd.9db43363d7370f4e.mp3",27211,"9db43363d7370f4e"],
["media/fx_cup.f220b51b90cc75e4.mp3",13366,"f220b51b90cc75e4"],
["media/fx_heart.c891ab23e7ececf6.mp3",42885,"c891ab23e7ececf6"],
["media/fx_hubbub.be80c7f4bab27620.mp3",50460,"be80c7f4bab27620"],
["media/fx_knock.e2adda487e765b29.mp3",19375,"e2adda487e765b29"],
["media/fx_ping.2c59926af5e54b07.mp3",13366,"2c59926af5e54b07"],
["media/fx_projector.1cc0f95c3a794621.mp3",230443,"1cc0f95c3a794621"],
["media/fx_rain.3ec5548a39342dee.mp3",231906,"3ec5548a39342dee"],
["media/fx_ring.86760c571b10f263.mp3",40534,"86760c571b10f263"],
["media/fx_rustle.8d7d065bf9693054.mp3",24077,"8d7d065bf9693054"],
["media/fx_shutter.a90b40de0197050e.mp3",9971,"a90b40de0197050e"],
["media/fx_step.33fa10b67586e1a8.mp3",10283,"33fa10b67586e1a8"],
["media/fx_thunder.59d5e79c6bae6bee.mp3",51505,"59d5e79c6bae6bee"],
["media/fx_waves.3db37111600a8718.mp3",266283,"3db37111600a8718"],
["media/game.0646fdf1de83815b.js",788369,"0646fdf1de83815b"],
["media/gb36_bkk.c8af7db59811effe.jpg",165329,"c8af7db59811effe"],
["media/gb36_busan.263b0a86adc3970f.jpg",122589,"263b0a86adc3970f"],
["media/gb36_doy.b5a4004879545b1f.jpg",58279,"b5a4004879545b1f"],
["media/gb36_haeun.f8b7674516ebea74.jpg",59899,"f8b7674516ebea74"],
["media/gb36_han.66b30b27f532f5eb.jpg",170104,"66b30b27f532f5eb"],
["media/gb36_hugff.31aa0554d79f8cc0.jpg",36149,"31aa0554d79f8cc0"],
["media/gb36_hugfm.fc4eedda6a446277.jpg",32647,"fc4eedda6a446277"],
["media/gb36_hugmm.78a152c37ba6475d.jpg",28571,"78a152c37ba6475d"],
["media/gb36_jeju.f321320117f574d4.jpg",160633,"f321320117f574d4"],
["media/gb36_jiho.f85b0b98126511d5.jpg",57529,"f85b0b98126511d5"],
["media/gb36_kissff.13924d4b87b6863e.jpg",40860,"13924d4b87b6863e"],
["media/gb36_kissfm.354a33d6815adec8.jpg",34720,"354a33d6815adec8"],
["media/gb36_kissmm.2cec2e31e415d715.jpg",31421,"2cec2e31e415d715"],
["media/gb36_lantern.51aa85dfac9a1507.jpg",149908,"51aa85dfac9a1507"],
["media/gb36_mali.bddbdd96917a6fdf.jpg",70791,"bddbdd96917a6fdf"],
["media/gb36_mira.507e8cbae7b88b2b.jpg",69760,"507e8cbae7b88b2b"],
["media/gb36_niran.78274460f0e59170.jpg",62267,"78274460f0e59170"],
["media/gb36_phuket.761ff9ee75b7e507.jpg",166849,"761ff9ee75b7e507"],
["media/gb36_propdoy.015ed8251bbb6077.jpg",47810,"015ed8251bbb6077"],
["media/gb36_prophaeun.76b52e814b8746ae.jpg",52980,"76b52e814b8746ae"],
["media/gb36_propjiho.2a012e3bc152b182.jpg",41571,"2a012e3bc152b182"],
["media/gb36_propmali.7ef085ca685880de.jpg",44793,"7ef085ca685880de"],
["media/gb36_propmira.0460da5c066cf0f9.jpg",55136,"0460da5c066cf0f9"],
["media/gb36_propniran.a91d9f817d8847e6.jpg",54029,"a91d9f817d8847e6"],
["media/gb36_shop.f6cdb4cd5defaa5a.jpg",165707,"f6cdb4cd5defaa5a"],
["media/gb36_snow.02adcfaedac4df70.jpg",144478,"02adcfaedac4df70"],
["media/gb36_tower.0cab9b5886eef07f.jpg",142784,"0cab9b5886eef07f"],
["media/gifts.45114e818986fa20.jpg",333413,"45114e818986fa20"],
["media/haeun.161ebe1bd614b910.jpg",156563,"161ebe1bd614b910"],
["media/haeun2.06a929930c133890.jpg",174564,"06a929930c133890"],
["media/haeun3.ddb75a0e32c31248.jpg",151996,"ddb75a0e32c31248"],
["media/haeun4.495316f0569a9cc9.jpg",122899,"495316f0569a9cc9"],
["media/hotel.b3a3d67399d4158e.jpg",176918,"b3a3d67399d4158e"],
["media/hy37_care.7bc8c76e7afc2262.jpg",64916,"7bc8c76e7afc2262"],
["media/hy37_cook.a36fef462bce48ae.jpg",64552,"a36fef462bce48ae"],
["media/hy37_doyf1.c2af62b1766d48f6.jpg",43835,"c2af62b1766d48f6"],
["media/hy37_doyf2.f8dc29d68c85dfd4.jpg",43689,"f8dc29d68c85dfd4"],
["media/hy37_doyf3.27eb6d21d74b06fd.jpg",46312,"27eb6d21d74b06fd"],
["media/hy37_doym1.37910de33dc1dd0d.jpg",41099,"37910de33dc1dd0d"],
["media/hy37_doym2.70709d7d241d39a6.jpg",41571,"70709d7d241d39a6"],
["media/hy37_doym3.00a73cd0393dbf05.jpg",42086,"00a73cd0393dbf05"],
["media/hy37_drive.897325da6b6cb2c3.jpg",71132,"897325da6b6cb2c3"],
["media/hy37_eyesdoy.29ca9659dfea93eb.jpg",31414,"29ca9659dfea93eb"],
["media/hy37_eyeshaeun.ca9579e886f0c5d9.jpg",31384,"ca9579e886f0c5d9"],
["media/hy37_eyesjiho.b49f068c7c0ee7ff.jpg",30181,"b49f068c7c0ee7ff"],
["media/hy37_eyesmali.bcc2f8ef3158bd47.jpg",37156,"bcc2f8ef3158bd47"],
["media/hy37_eyesmira.2501c2eb52b744b0.jpg",35736,"2501c2eb52b744b0"],
["media/hy37_eyesniran.a867b2c2efe7df54.jpg",35883,"a867b2c2efe7df54"],
["media/hy37_film.9596cebe27921edd.jpg",53557,"9596cebe27921edd"],
["media/hy37_flowers.adfb83d677296e46.jpg",58800,"adfb83d677296e46"],
["media/hy37_haeunf1.65168d52b8e18f2f.jpg",47638,"65168d52b8e18f2f"],
["media/hy37_haeunf2.4b1cc41140053bd2.jpg",47233,"4b1cc41140053bd2"],
["media/hy37_haeunf3.8e27eda160729757.jpg",49136,"8e27eda160729757"],
["media/hy37_haeunm1.e656af78a3ca4bb1.jpg",46283,"e656af78a3ca4bb1"],
["media/hy37_haeunm2.cdcac1f8482181ae.jpg",45560,"cdcac1f8482181ae"],
["media/hy37_haeunm3.df42ac90be059530.jpg",45367,"df42ac90be059530"],
["media/hy37_hands.5e6669ab7b60d1a1.jpg",45072,"5e6669ab7b60d1a1"],
["media/hy37_home.b3688d24e56be4d7.jpg",83539,"b3688d24e56be4d7"],
["media/hy37_jihof1.3dead0f674315f65.jpg",50213,"3dead0f674315f65"],
["media/hy37_jihof2.276a053a3a00dd8a.jpg",51158,"276a053a3a00dd8a"],
["media/hy37_jihof3.b331609b362f8660.jpg",52180,"b331609b362f8660"],
["media/hy37_jihom1.ba6b44027f6131d3.jpg",48768,"ba6b44027f6131d3"],
["media/hy37_jihom2.0425050625c7950b.jpg",49014,"0425050625c7950b"],
["media/hy37_jihom3.631c00ee39924c8b.jpg",49689,"631c00ee39924c8b"],
["media/hy37_kissdoyf1.74ce08bb0d2feeee.jpg",48274,"74ce08bb0d2feeee"],
["media/hy37_kissdoyf2.b3793af2746c08ae.jpg",47612,"b3793af2746c08ae"],
["media/hy37_kissdoyf3.a72bbd03269f7224.jpg",50211,"a72bbd03269f7224"],
["media/hy37_kissdoym1.43882380b1189140.jpg",44270,"43882380b1189140"],
["media/hy37_kissdoym2.a7f85c638c765b70.jpg",44877,"a7f85c638c765b70"],
["media/hy37_kissdoym3.48532a6d3b002963.jpg",44934,"48532a6d3b002963"],
["media/hy37_kisshaeunf1.ad00361055216792.jpg",47127,"ad00361055216792"],
["media/hy37_kisshaeunf2.a206241811be4800.jpg",47916,"a206241811be4800"],
["media/hy37_kisshaeunf3.d29cd789c52d3334.jpg",49674,"d29cd789c52d3334"],
["media/hy37_kisshaeunm1.1badc8b13fcb9882.jpg",45340,"1badc8b13fcb9882"],
["media/hy37_kisshaeunm2.78a21e91211ccef0.jpg",45468,"78a21e91211ccef0"],
["media/hy37_kisshaeunm3.c81a90bf08673c56.jpg",44978,"c81a90bf08673c56"],
["media/hy37_kissjihof1.d30ef92d873527de.jpg",46145,"d30ef92d873527de"],
["media/hy37_kissjihof2.e7388eb0cfe28861.jpg",45330,"e7388eb0cfe28861"],
["media/hy37_kissjihof3.3284e4d11a43ee7d.jpg",47704,"3284e4d11a43ee7d"],
["media/hy37_kissjihom1.6200a8c9da35795e.jpg",43394,"6200a8c9da35795e"],
["media/hy37_kissjihom2.704a9a391f841139.jpg",43015,"704a9a391f841139"],
["media/hy37_kissjihom3.1860e0baf95b2d14.jpg",43199,"1860e0baf95b2d14"],
["media/hy37_kissmiraf1.51676bb80c358116.jpg",51753,"51676bb80c358116"],
["media/hy37_kissmiraf2.cf88ac852ff8c613.jpg",51883,"cf88ac852ff8c613"],
["media/hy37_kissmiraf3.9efa9554a7bb3f6e.jpg",52653,"9efa9554a7bb3f6e"],
["media/hy37_kissmiram1.245ddbdac94b8c04.jpg",46653,"245ddbdac94b8c04"],
["media/hy37_kissmiram2.32b95caf5d6543bd.jpg",47663,"32b95caf5d6543bd"],
["media/hy37_kissmiram3.7c48f216975ce47f.jpg",47983,"7c48f216975ce47f"],
["media/hy37_kissniranf1.834f7ae2d8452d6d.jpg",50991,"834f7ae2d8452d6d"],
["media/hy37_kissniranf2.1b216e4435307a83.jpg",50573,"1b216e4435307a83"],
["media/hy37_kissniranf3.c20389559bde9911.jpg",53097,"c20389559bde9911"],
["media/hy37_kissniranm1.a859148efc9901c6.jpg",47840,"a859148efc9901c6"],
["media/hy37_kissniranm2.f1bfade60a2b1967.jpg",48731,"f1bfade60a2b1967"],
["media/hy37_kissniranm3.75e3682762bfcba2.jpg",48530,"75e3682762bfcba2"],
["media/hy37_malif1.a00034041ee92ac9.jpg",53899,"a00034041ee92ac9"],
["media/hy37_malif2.d501dc493bdc58a9.jpg",54110,"d501dc493bdc58a9"],
["media/hy37_malif3.0077c371430402e8.jpg",55355,"0077c371430402e8"],
["media/hy37_malim1.21277eb2e07530ce.jpg",50858,"21277eb2e07530ce"],
["media/hy37_malim2.ad2427212b7e69af.jpg",51466,"ad2427212b7e69af"],
["media/hy37_malim3.a3bbe2b9db9ceee2.jpg",51484,"a3bbe2b9db9ceee2"],
["media/hy37_miraf1.d3fac27a8cfe5d20.jpg",52550,"d3fac27a8cfe5d20"],
["media/hy37_miraf2.b49095907a243b48.jpg",53314,"b49095907a243b48"],
["media/hy37_miraf3.5c3fd0f3a2c89a16.jpg",54325,"5c3fd0f3a2c89a16"],
["media/hy37_miram1.f904dcc290a35b3d.jpg",51009,"f904dcc290a35b3d"],
["media/hy37_miram2.f02f8ba320bbe286.jpg",51340,"f02f8ba320bbe286"],
["media/hy37_miram3.9de8ca9138351beb.jpg",51452,"9de8ca9138351beb"],
["media/hy37_morning.2c655b770fd1333b.jpg",65753,"2c655b770fd1333b"],
["media/hy37_niranf1.1dca9e4f9dee658f.jpg",47977,"1dca9e4f9dee658f"],
["media/hy37_niranf2.735a7195b96296f4.jpg",47420,"735a7195b96296f4"],
["media/hy37_niranf3.34ce405e1ac66057.jpg",50990,"34ce405e1ac66057"],
["media/hy37_niranm1.28395cd40aa3089a.jpg",46076,"28395cd40aa3089a"],
["media/hy37_niranm2.3ad0b9aed5244b1f.jpg",46592,"3ad0b9aed5244b1f"],
["media/hy37_niranm3.9ee7728b17f96432.jpg",46671,"9ee7728b17f96432"],
["media/hy37_photo.10bbadc0b124473a.jpg",59251,"10bbadc0b124473a"],
["media/hy37_selfdoy.6dfb955055893ab6.jpg",51752,"6dfb955055893ab6"],
["media/hy37_selfhaeun.40df53959523905e.jpg",50791,"40df53959523905e"],
["media/hy37_selfjiho.1a3d902e7eacdb02.jpg",58158,"1a3d902e7eacdb02"],
["media/hy37_selfmali.9306349ab9fb6d84.jpg",57181,"9306349ab9fb6d84"],
["media/hy37_selfmira.e150007576ad3d40.jpg",54818,"e150007576ad3d40"],
["media/hy37_selfniran.89ba3cb13849e2d2.jpg",51760,"89ba3cb13849e2d2"],
["media/hy37_shop.064b99b08f8b831d.jpg",85182,"064b99b08f8b831d"],
["media/hy37_shutdoy.c49fb14c00febb9b.jpg",31295,"c49fb14c00febb9b"],
["media/hy37_shuthaeun.874f2510a58dbbbd.jpg",31274,"874f2510a58dbbbd"],
["media/hy37_shutjiho.153a61b9b5d0ccfc.jpg",29926,"153a61b9b5d0ccfc"],
["media/hy37_shutmali.590b7e1462c0acc3.jpg",37034,"590b7e1462c0acc3"],
["media/hy37_shutmira.21e49650913ad992.jpg",35300,"21e49650913ad992"],
["media/hy37_shutniran.923050841a641690.jpg",35779,"923050841a641690"],
["media/hy37_sing.39a37b1a3dcc88a2.jpg",59819,"39a37b1a3dcc88a2"],
["media/hy37_style.00b398202dc5cc1d.jpg",67638,"00b398202dc5cc1d"],
["media/inkbeach.65fded7eb426baa1.jpg",96638,"65fded7eb426baa1"],
["media/inkcups.6428a838220762dc.jpg",111381,"6428a838220762dc"],
["media/inkdoy.2c15cc57a5cf29b4.jpg",80209,"2c15cc57a5cf29b4"],
["media/inkhaeun.fbc2a29fe8240f90.jpg",83394,"fbc2a29fe8240f90"],
["media/inkhand.71d3c6f370ede0f1.jpg",84285,"71d3c6f370ede0f1"],
["media/inkhug.1d98f41cb5437bae.jpg",77749,"1d98f41cb5437bae"],
["media/inkjiho.73347e4926b89630.jpg",85286,"73347e4926b89630"],
["media/inkmali.809da4aea445e032.jpg",77803,"809da4aea445e032"],
["media/inkmira.a9936e7cdc97aa50.jpg",86111,"a9936e7cdc97aa50"],
["media/inkniran.5f86d5150e745b11.jpg",82262,"5f86d5150e745b11"],
["media/inkrain.d2af8206cefd817f.jpg",121251,"d2af8206cefd817f"],
["media/inkriver.21955c68f10ee347.jpg",107467,"21955c68f10ee347"],
["media/inkroof.2150e8e56e460957.jpg",89031,"2150e8e56e460957"],
["media/inkshade.b14515d7a5f09b76.jpg",65822,"b14515d7a5f09b76"],
["media/inn.2e9e4125950a4961.jpg",197839,"2e9e4125950a4961"],
["media/jeju.ba8671d828f09e2f.jpg",94862,"ba8671d828f09e2f"],
["media/jiho.f452c40190d47dff.jpg",146581,"f452c40190d47dff"],
["media/jiho2.997ba3e9fbe83a81.jpg",183241,"997ba3e9fbe83a81"],
["media/jiho3.4477bdf6f67bd841.jpg",192109,"4477bdf6f67bd841"],
["media/jiho4.8d553818672c135d.jpg",111073,"8d553818672c135d"],
["media/karaoke.0dc27f5445324f91.jpg",185129,"0dc27f5445324f91"],
["media/kitchen.a6f663a91f9d1f4e.jpg",245065,"a6f663a91f9d1f4e"],
["media/kr_doy_answerDoor.98f0dcbfed147608.mp3",55628,"98f0dcbfed147608"],
["media/kr_doy_arrival.ff2ecf133bc75ffb.mp3",24236,"ff2ecf133bc75ffb"],
["media/kr_doy_blackout.4b7ff937c8e20458.mp3",22508,"4b7ff937c8e20458"],
["media/kr_doy_boat.c96fce75fe05bf17.mp3",17612,"c96fce75fe05bf17"],
["media/kr_doy_confide.3b600667311bb2cf.mp3",71468,"3b600667311bb2cf"],
["media/kr_doy_date.4fe8d9d448ea16d4.mp3",20492,"4fe8d9d448ea16d4"],
["media/kr_doy_distance.5c42c543a76ede7e.mp3",47852,"5c42c543a76ede7e"],
["media/kr_doy_end.f7b87c0fb9dfda14.mp3",35468,"f7b87c0fb9dfda14"],
["media/kr_doy_fear.b4753094b6e1ada5.mp3",48140,"b4753094b6e1ada5"],
["media/kr_doy_friend.86d5d094d11e52d8.mp3",36044,"86d5d094d11e52d8"],
["media/kr_doy_gaze.e0852d1089c5086c.mp3",22220,"e0852d1089c5086c"],
["media/kr_doy_kiss.2dbac8d579bfb143.mp3",21932,"2dbac8d579bfb143"],
["media/kr_doy_meet.bfba607d7846e827.mp3",29420,"bfba607d7846e827"],
["media/kr_doy_name.17bf4e485c7c4cb7.mp3",40076,"17bf4e485c7c4cb7"],
["media/kr_doy_platform.a34f76a657ec88ab.mp3",17612,"a34f76a657ec88ab"],
["media/kr_doy_romance.a3d44989670ca445.mp3",42380,"a3d44989670ca445"],
["media/kr_doy_space.19c1364526aebfec.mp3",18476,"19c1364526aebfec"],
["media/kr_doy_terms.b693725b728b16f6.mp3",42380,"b693725b728b16f6"],
["media/kr_doy_truth.1724966cabd311c4.mp3",78956,"1724966cabd311c4"],
["media/kr_doy_voice.3ad8f5228f76b7ab.mp3",6956,"3ad8f5228f76b7ab"],
["media/kr_doy_warm.06407ac64ca87354.mp3",21068,"06407ac64ca87354"],
["media/kr_doy_water.0113a4fb43f1b19f.mp3",20204,"0113a4fb43f1b19f"],
["media/kr_haeun_answerDoor.ade3fd7ef6134e47.mp3",52748,"ade3fd7ef6134e47"],
["media/kr_haeun_arrival.3752cba6e765fbb8.mp3",28268,"3752cba6e765fbb8"],
["media/kr_haeun_blackout.bb8d61452c074bb0.mp3",22796,"bb8d61452c074bb0"],
["media/kr_haeun_boat.4ad33a003449aa60.mp3",14732,"4ad33a003449aa60"],
["media/kr_haeun_confide.f18e5c2d87c0bcbd.mp3",78668,"f18e5c2d87c0bcbd"],
["media/kr_haeun_date.e30ce8ff8eda520b.mp3",24812,"e30ce8ff8eda520b"],
["media/kr_haeun_distance.0d6d1d222d678657.mp3",48716,"0d6d1d222d678657"],
["media/kr_haeun_end.dddace21993ccd20.mp3",36044,"dddace21993ccd20"],
["media/kr_haeun_fear.c7ae39e5f0bc8350.mp3",70028,"c7ae39e5f0bc8350"],
["media/kr_haeun_friend.22414b6eac55eea8.mp3",35756,"22414b6eac55eea8"],
["media/kr_haeun_gaze.3155dc4055334811.mp3",25100,"3155dc4055334811"],
["media/kr_haeun_goodbye36.a202c586e01843ad.mp3",45044,"a202c586e01843ad"],
["media/kr_haeun_kiss.760b113be8bd34a2.mp3",21356,"760b113be8bd34a2"],
["media/kr_haeun_knock.620f0fee72a30094.mp3",25964,"620f0fee72a30094"],
["media/kr_haeun_meet.cd3567c78518dc8d.mp3",44972,"cd3567c78518dc8d"],
["media/kr_haeun_name.80f6e2f4820efa6b.mp3",39500,"80f6e2f4820efa6b"],
["media/kr_haeun_platform.a4bf770973440801.mp3",17324,"a4bf770973440801"],
["media/kr_haeun_romance.161a4033418a29bd.mp3",42668,"161a4033418a29bd"],
["media/kr_haeun_space.1368af5a349374db.mp3",23372,"1368af5a349374db"],
["media/kr_haeun_terms.b389b1c25d020d84.mp3",42956,"b389b1c25d020d84"],
["media/kr_haeun_truth.b114a5e38b374a4e.mp3",83852,"b114a5e38b374a4e"],
["media/kr_haeun_voice.b200bf18865e092d.mp3",8396,"b200bf18865e092d"],
["media/kr_haeun_warm.6d287774839f7fee.mp3",26540,"6d287774839f7fee"],
["media/kr_haeun_water.2506a6365af4226b.mp3",21356,"2506a6365af4226b"],
["media/kr_jiho_answerDoor.ca40df2b4b3b3a2f.mp3",55052,"ca40df2b4b3b3a2f"],
["media/kr_jiho_arrival.69b963d2c60d5dfd.mp3",36044,"69b963d2c60d5dfd"],
["media/kr_jiho_blackout.7eab7196dd062538.mp3",21068,"7eab7196dd062538"],
["media/kr_jiho_boat.2d04bc3af18b81b9.mp3",17324,"2d04bc3af18b81b9"],
["media/kr_jiho_confide.becc54a2686118e9.mp3",92492,"becc54a2686118e9"],
["media/kr_jiho_date.6ce21009d574f4f0.mp3",22220,"6ce21009d574f4f0"],
["media/kr_jiho_distance.8d46f872bf441b3f.mp3",47564,"8d46f872bf441b3f"],
["media/kr_jiho_end.3af989ad28f3f067.mp3",35756,"3af989ad28f3f067"],
["media/kr_jiho_fear.4c54e4467242d561.mp3",63980,"4c54e4467242d561"],
["media/kr_jiho_friend.91ee9bd45cb3a8f5.mp3",35180,"91ee9bd45cb3a8f5"],
["media/kr_jiho_gaze.8d1ae7edadfe73df.mp3",28268,"8d1ae7edadfe73df"],
["media/kr_jiho_kiss.fece557bee59f1a6.mp3",21068,"fece557bee59f1a6"],
["media/kr_jiho_knock.e6592dc4d071fa1e.mp3",25964,"e6592dc4d071fa1e"],
["media/kr_jiho_meet.4e4420911df1a1c4.mp3",35756,"4e4420911df1a1c4"],
["media/kr_jiho_name.3d16c713290c17f7.mp3",39212,"3d16c713290c17f7"],
["media/kr_jiho_platform.bd455aafbd2a544f.mp3",18476,"bd455aafbd2a544f"],
["media/kr_jiho_romance.268c77da439f1da2.mp3",41516,"268c77da439f1da2"],
["media/kr_jiho_space.098c29e9ac4840f2.mp3",21068,"098c29e9ac4840f2"],
["media/kr_jiho_terms.a05393740d962ad4.mp3",42668,"a05393740d962ad4"],
["media/kr_jiho_voice.67310f5bad8de319.mp3",6956,"67310f5bad8de319"],
["media/kr_jiho_warm.aab0e115c1432ffa.mp3",28844,"aab0e115c1432ffa"],
["media/kr_jiho_water.7e7bb220702d7e5a.mp3",22220,"7e7bb220702d7e5a"],
["media/kr_mali_answerDoor.1f4555d7f0650d58.mp3",56492,"1f4555d7f0650d58"],
["media/kr_mali_arrival.fe51698efa43260b.mp3",26828,"fe51698efa43260b"],
["media/kr_mali_blackout.f8ad0b66e4bc3ae4.mp3",22508,"f8ad0b66e4bc3ae4"],
["media/kr_mali_boat.70b4de6e216e1c8e.mp3",17612,"70b4de6e216e1c8e"],
["media/kr_mali_confide.5a1ae1d6a3f06302.mp3",84140,"5a1ae1d6a3f06302"],
["media/kr_mali_date.6855905e122dfa56.mp3",23948,"6855905e122dfa56"],
["media/kr_mali_distance.9935fd0d85ede9de.mp3",48140,"9935fd0d85ede9de"],
["media/kr_mali_end.76f3a6c2d263cd8e.mp3",35756,"76f3a6c2d263cd8e"],
["media/kr_mali_fear.dbccb8b507fd71aa.mp3",52748,"dbccb8b507fd71aa"],
["media/kr_mali_friend.f3c0283effc13361.mp3",35756,"f3c0283effc13361"],
["media/kr_mali_gaze.3dfc7c4466dcf026.mp3",22508,"3dfc7c4466dcf026"],
["media/kr_mali_goodbye36.8dbbb974b88e5fda.mp3",31724,"8dbbb974b88e5fda"],
["media/kr_mali_kiss.ed1d42f776b5aa09.mp3",22508,"ed1d42f776b5aa09"],
["media/kr_mali_knock.65c0da95283c4bbf.mp3",25964,"65c0da95283c4bbf"],
["media/kr_mali_meet.9f495ac1d8b5ffb8.mp3",34892,"9f495ac1d8b5ffb8"],
["media/kr_mali_name.8ae7ff81015e4305.mp3",39500,"8ae7ff81015e4305"],
["media/kr_mali_platform.1f75a1411ecdc4c8.mp3",17612,"1f75a1411ecdc4c8"],
["media/kr_mali_romance.ea2595aa8b1496d5.mp3",41516,"ea2595aa8b1496d5"],
["media/kr_mali_space.d7e28c702f7a7439.mp3",22220,"d7e28c702f7a7439"],
["media/kr_mali_terms.c8bb2ebe26fc6cd6.mp3",42668,"c8bb2ebe26fc6cd6"],
["media/kr_mali_truth.29e4874f34fb926f.mp3",86444,"29e4874f34fb926f"],
["media/kr_mali_voice.fa86bc1bca45dad9.mp3",8396,"fa86bc1bca45dad9"],
["media/kr_mali_warm.8f0a96f04e9e94b2.mp3",25676,"8f0a96f04e9e94b2"],
["media/kr_mali_water.805f833ef70a4aae.mp3",22508,"805f833ef70a4aae"],
["media/kr_mira_answerDoor.0e45e50565697603.mp3",55628,"0e45e50565697603"],
["media/kr_mira_arrival.681640af57f2d7ec.mp3",31436,"681640af57f2d7ec"],
["media/kr_mira_blackout.3831e95ddfeaf608.mp3",22796,"3831e95ddfeaf608"],
["media/kr_mira_boat.61c91cec7065715b.mp3",18188,"61c91cec7065715b"],
["media/kr_mira_confide.f115c4b7dafacd57.mp3",77516,"f115c4b7dafacd57"],
["media/kr_mira_date.dad12c54547416ab.mp3",27404,"dad12c54547416ab"],
["media/kr_mira_distance.113e004d8a9dc8fa.mp3",48140,"113e004d8a9dc8fa"],
["media/kr_mira_end.e4ef57a50b7cd62b.mp3",36044,"e4ef57a50b7cd62b"],
["media/kr_mira_fear.f224bcdfa30ee7b0.mp3",55916,"f224bcdfa30ee7b0"],
["media/kr_mira_friend.9ed579c56fb41f7f.mp3",36908,"9ed579c56fb41f7f"],
["media/kr_mira_gaze.da6cc1904a53fe69.mp3",22220,"da6cc1904a53fe69"],
["media/kr_mira_kiss.6a1f839284c8a1d4.mp3",22796,"6a1f839284c8a1d4"],
["media/kr_mira_knock.9dd5b7aa7d28663d.mp3",27404,"9dd5b7aa7d28663d"],
["media/kr_mira_meet.18ace83403bb2678.mp3",39212,"18ace83403bb2678"],
["media/kr_mira_name.e86efcf073a8cb55.mp3",40364,"e86efcf073a8cb55"],
["media/kr_mira_platform.ebf54a49fd091182.mp3",17612,"ebf54a49fd091182"],
["media/kr_mira_romance.0eb04319c0b09206.mp3",41804,"0eb04319c0b09206"],
["media/kr_mira_space.fdf5cd66cf882e96.mp3",20204,"fdf5cd66cf882e96"],
["media/kr_mira_terms.9b3d024ddc50db96.mp3",43244,"9b3d024ddc50db96"],
["media/kr_mira_voice.441aaac8ca195279.mp3",9548,"441aaac8ca195279"],
["media/kr_mira_warm.c654afd113209379.mp3",34892,"c654afd113209379"],
["media/kr_mira_water.cb258bd46f2c9174.mp3",23372,"cb258bd46f2c9174"],
["media/kr_niran_answerDoor.fff96e37d6e73bc0.mp3",52460,"fff96e37d6e73bc0"],
["media/kr_niran_arrival.26b1bd2308433ecb.mp3",24524,"26b1bd2308433ecb"],
["media/kr_niran_blackout.e849399cb5cc9578.mp3",21644,"e849399cb5cc9578"],
["media/kr_niran_boat.6dfbf4613e0d8cb8.mp3",17036,"6dfbf4613e0d8cb8"],
["media/kr_niran_confide.7492f0a1235b67d5.mp3",80972,"7492f0a1235b67d5"],
["media/kr_niran_date.038dee292a0581dd.mp3",22796,"038dee292a0581dd"],
["media/kr_niran_distance.b68764673666403e.mp3",48140,"b68764673666403e"],
["media/kr_niran_end.0427a742af8a0cd2.mp3",35756,"0427a742af8a0cd2"],
["media/kr_niran_fear.668bb5ca856ce0da.mp3",55916,"668bb5ca856ce0da"],
["media/kr_niran_friend.de67b1b5d4101658.mp3",35468,"de67b1b5d4101658"],
["media/kr_niran_gaze.a9bcd42bc774da54.mp3",18188,"a9bcd42bc774da54"],
["media/kr_niran_kiss.77d6abffd61d14f8.mp3",24524,"77d6abffd61d14f8"],
["media/kr_niran_meet.530863b885d433e5.mp3",38348,"530863b885d433e5"],
["media/kr_niran_name.3c6b165ad87e85f9.mp3",38924,"3c6b165ad87e85f9"],
["media/kr_niran_platform.4ada598acde646ee.mp3",16460,"4ada598acde646ee"],
["media/kr_niran_romance.2594bd165b2730c9.mp3",42668,"2594bd165b2730c9"],
["media/kr_niran_space.fc95f390b592fe62.mp3",23372,"fc95f390b592fe62"],
["media/kr_niran_terms.98159e185cb74a45.mp3",42092,"98159e185cb74a45"],
["media/kr_niran_truth.ced99d932daff7b7.mp3",81836,"ced99d932daff7b7"],
["media/kr_niran_voice.0e2293595047f7ca.mp3",7532,"0e2293595047f7ca"],
["media/kr_niran_warm.227054c48b444a86.mp3",23084,"227054c48b444a86"],
["media/kr_niran_water.ba000ae501e7a687.mp3",21644,"ba000ae501e7a687"],
["media/m1a.367abb025c72cdd6.jpg",65574,"367abb025c72cdd6"],
["media/m1b.8fae52daf75e6daf.jpg",52146,"8fae52daf75e6daf"],
["media/m1c.00e4aca0a5926766.jpg",68573,"00e4aca0a5926766"],
["media/m2a.a9071c27229ba8cf.jpg",67440,"a9071c27229ba8cf"],
["media/m2b.161d68acf656a9d0.jpg",52220,"161d68acf656a9d0"],
["media/m2c.808ca2a0070bb9be.jpg",71021,"808ca2a0070bb9be"],
["media/m3a.860cc66099d218b5.jpg",66216,"860cc66099d218b5"],
["media/m3b.8ff573156e2a5887.jpg",51441,"8ff573156e2a5887"],
["media/m3c.9c581fa42147bbd6.jpg",68594,"9c581fa42147bbd6"],
["media/mali.f6327157869685a8.jpg",226044,"f6327157869685a8"],
["media/mali2.669edce8159555a8.jpg",271208,"669edce8159555a8"],
["media/mali3.811b59070c07a892.jpg",236362,"811b59070c07a892"],
["media/mali4.9b97f3c9dc4da02c.jpg",134879,"9b97f3c9dc4da02c"],
["media/manrope.14be4114dcfde746.woff2",24376,"14be4114dcfde746"],
["media/market.2b6351e7cfea533e.jpg",239035,"2b6351e7cfea533e"],
["media/mira.abef2aa342dc899e.jpg",225398,"abef2aa342dc899e"],
["media/mira2.db32524a0f8df1e5.jpg",240364,"db32524a0f8df1e5"],
["media/mira3.0959476f574ef6db.jpg",214540,"0959476f574ef6db"],
["media/mira4.b399625c8f58fcbd.jpg",125022,"b399625c8f58fcbd"],
["media/niran.b668366820066e79.jpg",217675,"b668366820066e79"],
["media/niran2.5ec5f128d4ce953d.jpg",210511,"5ec5f128d4ce953d"],
["media/niran3.c0bbf27f26a195ba.jpg",217009,"c0bbf27f26a195ba"],
["media/niran4.a0c0443d33ada226.jpg",118787,"a0c0443d33ada226"],
["media/norebang.b17b9a89dd0ecc54.jpg",79464,"b17b9a89dd0ecc54"],
["media/pier.487f2261ee4a2d31.jpg",213851,"487f2261ee4a2d31"],
["media/pinyon-script-normal.423ce1f38ec9acbd.woff2",38792,"423ce1f38ec9acbd"],
["media/portraits.39ccb570717dff0f.jpg",76327,"39ccb570717dff0f"],
["media/ramen.6be476c2bc375cc1.jpg",87930,"6be476c2bc375cc1"],
["media/river.d10c3203e70b15bb.jpg",218317,"d10c3203e70b15bb"],
["media/romance.49a85cb97a6203a2.mp3",1152428,"49a85cb97a6203a2"],
["media/roof.a5dfa593d1be1722.jpg",223659,"a5dfa593d1be1722"],
["media/skybar.e88c0b0980d51d1e.jpg",106845,"e88c0b0980d51d1e"],
["media/studio.74024ac8d436b4ee.jpg",240384,"74024ac8d436b4ee"],
["media/style.fd2a865526018bf4.css",174974,"fd2a865526018bf4"],
["media/surprise0.4bd27ecd56bc413e.jpg",355665,"4bd27ecd56bc413e"],
["media/surprise1.2d838f6239ba76e8.jpg",358978,"2d838f6239ba76e8"],
["media/theme.c193a05335ed4c4b.mp3",1164188,"c193a05335ed4c4b"],
["media/theme_doy.24ecb81bfa8f9715.mp3",252386,"24ecb81bfa8f9715"],
["media/theme_haeun.0981f49a3806059a.mp3",252386,"0981f49a3806059a"],
["media/theme_jiho.9d4beeb24f840435.mp3",252386,"9d4beeb24f840435"],
["media/theme_mali.380a99bd6db30c58.mp3",252386,"380a99bd6db30c58"],
["media/theme_mira.939e2bd3490de33a.mp3",252386,"939e2bd3490de33a"],
["media/theme_niran.7d50e924f7ae7f90.mp3",252386,"7d50e924f7ae7f90"],
["media/tower.867e39db4175bbad.jpg",77361,"867e39db4175bbad"],
["media/tracks.0e200607e9460b85.jpg",212886,"0e200607e9460b85"],
["media/v_bee_arrive.2521c89d3d5d85a9.mp3",29132,"2521c89d3d5d85a9"],
["media/v_bee_boarding.7065378616113045.mp3",57068,"7065378616113045"],
["media/v_bee_call.00273c0a0130bf27.mp3",45836,"00273c0a0130bf27"],
["media/v_bee_intro.2d8314a6d47ba902.mp3",30860,"2d8314a6d47ba902"],
["media/v_bee_knell.0a9b99acaaef73b6.mp3",73484,"0a9b99acaaef73b6"],
["media/v_bee_office_ask2.d00b775b274c3dea.mp3",26252,"d00b775b274c3dea"],
["media/v_bee_office_mail.d5b99ff45dcf8b30.mp3",37196,"d5b99ff45dcf8b30"],
["media/v_bee_office_other.be14db6238060cd0.mp3",69740,"be14db6238060cd0"],
["media/v_bee_office_quiet.18cca7fc48e98540.mp3",32588,"18cca7fc48e98540"],
["media/v_bee_office_record.784f5a937c3a182d.mp3",25388,"784f5a937c3a182d"],
["media/v_bee_reel.3b12403478f24bce.mp3",93644,"3b12403478f24bce"],
["media/v_doy_answerDoor.6cb7886794fda365.mp3",51596,"6cb7886794fda365"],
["media/v_doy_distance.f803bc93ce79be34.mp3",49292,"f803bc93ce79be34"],
["media/v_doy_end.3b251d7273d60320.mp3",36908,"3b251d7273d60320"],
["media/v_doy_knock.4fbf8101e3a95297.mp3",23660,"4fbf8101e3a95297"],
["media/v_doy_last_mail.455afce974e18548.mp3",60812,"455afce974e18548"],
["media/v_doy_last_stay.2df5bc9f4dc1961e.mp3",32300,"2df5bc9f4dc1961e"],
["media/v_doy_last_wind.274d63fba8796492.mp3",43820,"274d63fba8796492"],
["media/v_doy_market_bee.f44c56fd8ad7d41e.mp3",41228,"f44c56fd8ad7d41e"],
["media/v_doy_market_later.e561288a118c97cb.mp3",32012,"e561288a118c97cb"],
["media/v_doy_market_mail.ec7003ebe613d5af.mp3",43532,"ec7003ebe613d5af"],
["media/v_doy_platform.13c404ce8ce4c521.mp3",21068,"13c404ce8ce4c521"],
["media/v_doy_promise_ask.45473069ba73e5e5.mp3",36620,"45473069ba73e5e5"],
["media/v_doy_promise_ask2.a0363a4b3fa7352c.mp3",58796,"a0363a4b3fa7352c"],
["media/v_doy_promise_check.f2d3038a3ed40a56.mp3",29132,"f2d3038a3ed40a56"],
["media/v_doy_promise_desk.289f1dcc6ae2a90a.mp3",22220,"289f1dcc6ae2a90a"],
["media/v_doy_promise_mail.0f37c533044f8168.mp3",55916,"0f37c533044f8168"],
["media/v_doy_promise_other.7a74fcfeb66f992c.mp3",38636,"7a74fcfeb66f992c"],
["media/v_doy_promise_tea.d60e826c0dd45144.mp3",31436,"d60e826c0dd45144"],
["media/v_doy_romance.1a8ca916e5875632.mp3",40940,"1a8ca916e5875632"],
["media/v_doy_terms.b0dca0ae1d3bad93.mp3",36620,"b0dca0ae1d3bad93"],
["media/v_doy_truth.d01aa8272cb3cf70.mp3",74924,"d01aa8272cb3cf70"],
["media/v_haeun_blackout.e3f3fcd026441ac3.mp3",15308,"e3f3fcd026441ac3"],
["media/v_haeun_boat.fd836af17f0378ab.mp3",19052,"fd836af17f0378ab"],
["media/v_haeun_distance.aabec09a142db950.mp3",49868,"aabec09a142db950"],
["media/v_haeun_end.6fdd57828a03a462.mp3",39500,"6fdd57828a03a462"],
["media/v_haeun_fear.47e7f6a2325437a9.mp3",59084,"47e7f6a2325437a9"],
["media/v_haeun_friend.d889861c3265984f.mp3",37484,"d889861c3265984f"],
["media/v_haeun_knock.23940776c2c35d20.mp3",23660,"23940776c2c35d20"],
["media/v_haeun_meet.1164c16c148e9bae.mp3",34892,"1164c16c148e9bae"],
["media/v_haeun_name.11e1d5a2be9e52bb.mp3",35180,"11e1d5a2be9e52bb"],
["media/v_haeun_romance.b4b9dbd81ab9d96d.mp3",42092,"b4b9dbd81ab9d96d"],
["media/v_haeun_voice.b6a27cbbd1867093.mp3",10988,"b6a27cbbd1867093"],
["media/v_haeun_water.8f2f8140adb542a5.mp3",31724,"8f2f8140adb542a5"],
["media/v_jiho_answerDoor.5a8e36cd84ad94d0.mp3",47852,"5a8e36cd84ad94d0"],
["media/v_jiho_confide.39528a6f54437170.mp3",62828,"39528a6f54437170"],
["media/v_jiho_last_ask2.917a046fbecbda8c.mp3",48140,"917a046fbecbda8c"],
["media/v_jiho_last_mail.87ba544c360df8a5.mp3",61676,"87ba544c360df8a5"],
["media/v_jiho_last_wind.54da420b08c3e00d.mp3",38636,"54da420b08c3e00d"],
["media/v_jiho_market_ask2.8dea00cb9a51293b.mp3",33740,"8dea00cb9a51293b"],
["media/v_jiho_market_bee.eb91d343e26dd714.mp3",40652,"eb91d343e26dd714"],
["media/v_jiho_market_cook.6394a6877574d4fc.mp3",38636,"6394a6877574d4fc"],
["media/v_jiho_market_later.f397398cb5975d42.mp3",30860,"f397398cb5975d42"],
["media/v_jiho_market_mail.63fccfd3c8f6077a.mp3",44396,"63fccfd3c8f6077a"],
["media/v_jiho_market_other.52cf5ffd718bcba1.mp3",46412,"52cf5ffd718bcba1"],
["media/v_jiho_platform.34d0d48959529721.mp3",13004,"34d0d48959529721"],
["media/v_jiho_promise_ask.e10407503e6c7460.mp3",36044,"e10407503e6c7460"],
["media/v_jiho_promise_ask2.ffae7763d1e45717.mp3",60812,"ffae7763d1e45717"],
["media/v_jiho_promise_check.dc50d8c61759ce79.mp3",30284,"dc50d8c61759ce79"],
["media/v_jiho_promise_desk.0163fe7cbc491832.mp3",20780,"0163fe7cbc491832"],
["media/v_jiho_promise_mail.a205caef5d0b7f70.mp3",60236,"a205caef5d0b7f70"],
["media/v_jiho_promise_other.89d2a97ce68ac3c3.mp3",39500,"89d2a97ce68ac3c3"],
["media/v_jiho_promise_tea.09d2392e57850a1f.mp3",32012,"09d2392e57850a1f"],
["media/v_jiho_terms.ef998a4d2f2f6887.mp3",33164,"ef998a4d2f2f6887"],
["media/v_jiho_truth.7305c41f1994150e.mp3",70316,"7305c41f1994150e"],
["media/v_jiho_water.287553f3d22b05a2.mp3",23372,"287553f3d22b05a2"],
["media/v_mali_last_all.ea02a7e8158bd89e.mp3",34892,"ea02a7e8158bd89e"],
["media/v_mali_last_ask2.36acc5b5aff46a61.mp3",55916,"36acc5b5aff46a61"],
["media/v_mali_last_mail.9a29a4446905625a.mp3",62828,"9a29a4446905625a"],
["media/v_mali_last_other.ec5fb7b1f7388ecf.mp3",53324,"ec5fb7b1f7388ecf"],
["media/v_mali_last_space.a4288e475983a0fe.mp3",34892,"a4288e475983a0fe"],
["media/v_mali_last_stay.e0fef09f1500eb3c.mp3",34028,"e0fef09f1500eb3c"],
["media/v_mali_last_talk.2fac31dc3ee05e15.mp3",22796,"2fac31dc3ee05e15"],
["media/v_mali_last_wind.15b72b4346441902.mp3",43532,"15b72b4346441902"],
["media/v_mali_market_ask2.f949719dcbfd49fa.mp3",43532,"f949719dcbfd49fa"],
["media/v_mali_market_bee.118e00d9e23f5835.mp3",42092,"118e00d9e23f5835"],
["media/v_mali_market_cook.545b9baa64f4b232.mp3",43532,"545b9baa64f4b232"],
["media/v_mali_market_later.65bf046aa9bdf8b0.mp3",31436,"65bf046aa9bdf8b0"],
["media/v_mali_market_mail.7c9cc97146c5afbf.mp3",44684,"7c9cc97146c5afbf"],
["media/v_mali_market_other.0b9af25ab863c67e.mp3",51308,"0b9af25ab863c67e"],
["media/v_niran_answerDoor.219b9551bfa789db.mp3",51596,"219b9551bfa789db"],
["media/v_niran_blackout.206a5ef809879355.mp3",17036,"206a5ef809879355"],
["media/v_niran_boat.d5aec68438a3f081.mp3",17900,"d5aec68438a3f081"],
["media/v_niran_confide.f2984f3e8bbc9261.mp3",75500,"f2984f3e8bbc9261"],
["media/v_niran_distance.0e3f13585892a7be.mp3",48140,"0e3f13585892a7be"],
["media/v_niran_end.9b9958b323fdf6ae.mp3",41228,"9b9958b323fdf6ae"],
["media/v_niran_fear.e50e02fe36a98fac.mp3",51884,"e50e02fe36a98fac"],
["media/v_niran_friend.fdf537754e50a289.mp3",38924,"fdf537754e50a289"],
["media/v_niran_knock.ef7b25f4058ad20b.mp3",23660,"ef7b25f4058ad20b"],
["media/v_niran_last_all.87be625ac8fee2c6.mp3",30284,"87be625ac8fee2c6"],
["media/v_niran_last_ask2.d6e74a4fee8d3b7c.mp3",42092,"d6e74a4fee8d3b7c"],
["media/v_niran_last_mail.a8a69fe097db4a5c.mp3",47852,"a8a69fe097db4a5c"],
["media/v_niran_last_other.5329ed3fd4221d15.mp3",29132,"5329ed3fd4221d15"],
["media/v_niran_last_space.1bdd259aaac43b19.mp3",16748,"1bdd259aaac43b19"],
["media/v_niran_last_stay.2da5fe1e8c5d8df4.mp3",19916,"2da5fe1e8c5d8df4"],
["media/v_niran_last_talk.1c5fa67506835c60.mp3",12428,"1c5fa67506835c60"],
["media/v_niran_last_wind.57c7f217a0f306a3.mp3",31148,"57c7f217a0f306a3"],
["media/v_niran_market_ask2.d871d7695be8fdbb.mp3",28844,"d871d7695be8fdbb"],
["media/v_niran_market_bee.4d550ebbcccbddc3.mp3",35468,"4d550ebbcccbddc3"],
["media/v_niran_market_cook.b550f6479da71aa0.mp3",33164,"b550f6479da71aa0"],
["media/v_niran_market_later.081f501f7524c5d3.mp3",26828,"081f501f7524c5d3"],
["media/v_niran_market_mail.433449886c714d35.mp3",39212,"433449886c714d35"],
["media/v_niran_market_other.f8e3a4e3be5d41c2.mp3",39500,"f8e3a4e3be5d41c2"],
["media/v_niran_meet.cb391391949c6499.mp3",40364,"cb391391949c6499"],
["media/v_niran_name.b6a45e460ce47d29.mp3",34316,"b6a45e460ce47d29"],
["media/v_niran_platform.c05eb90245bd717f.mp3",19628,"c05eb90245bd717f"],
["media/v_niran_promise_ask.b5b032f5e177e062.mp3",32300,"b5b032f5e177e062"],
["media/v_niran_promise_ask2.827df3357fcb89df.mp3",46988,"827df3357fcb89df"],
["media/v_niran_promise_check.ebfe1a1c94427cdf.mp3",26828,"ebfe1a1c94427cdf"],
["media/v_niran_promise_desk.b109a0099bfcf7a0.mp3",18476,"b109a0099bfcf7a0"],
["media/v_niran_promise_mail.591f6fbde8d2e7f4.mp3",50732,"591f6fbde8d2e7f4"],
["media/v_niran_promise_other.bde58f7edf4f473d.mp3",34316,"bde58f7edf4f473d"],
["media/v_niran_promise_tea.1a8f56dc40a55277.mp3",24812,"1a8f56dc40a55277"],
["media/v_niran_romance.147000ad69dea9e3.mp3",41804,"147000ad69dea9e3"],
["media/v_niran_terms.4a7ca2e99be12e52.mp3",40652,"4a7ca2e99be12e52"],
["media/v_niran_truth.77f2f4c90e961d9b.mp3",77228,"77f2f4c90e961d9b"],
["media/v_niran_voice.51d98e52ab7ceda7.mp3",12428,"51d98e52ab7ceda7"],
["media/v_niran_water.a2469ba65b439f86.mp3",27692,"a2469ba65b439f86"]]).map(([name,size,hash])=>[new URL(name,ROOT).href,{name,size,hash}]));
const TOTAL = [...BOOK.values()].reduce((sum,f)=>sum+f.size,0);
const core = [...BOOK.keys()].filter(url=>!url.endsWith('.mp3') && (!url.endsWith('.jpg') || url.includes('/cover.')));
const pending = new Map();
const delay = ms => new Promise(resolve=>setTimeout(resolve,ms));

// A complete response is required even if a media player requested only part of it.
async function download(cache, url) {
  const {name,hash,size} = BOOK.get(url);
  for(let n=0;n<3;n++) {
    try {
      const immutable=name.startsWith('media/');
      const address=immutable ? url : url+'?v='+hash;
      const abort=new AbortController(), timer=setTimeout(()=>abort.abort(),30000);
      let response, body;
      try {
        response=await fetch(address,{cache:immutable&&!n?'force-cache':'reload',signal:abort.signal});
        if(response.status!==200 || response.redirected) throw Error('Incomplete file');
        body=await response.arrayBuffer();
      } finally { clearTimeout(timer); }
      if(body.byteLength!==size) throw Error('Unexpected length');
      const digest=new Uint8Array(await crypto.subtle.digest('SHA-256',body));
      const id=Array.from(digest.subarray(0,8),n=>n.toString(16).padStart(2,'0')).join('');
      if(id!==hash) throw Error('New version still deploying');
      const headers=new Headers({'Content-Type':response.headers.get('Content-Type') || 'application/octet-stream',
        'Content-Length':String(size)});
      if(name.endsWith('.mp3')){headers.set('Content-Type','audio/mpeg');headers.set('Accept-Ranges','bytes')}
      await cache.put(url,new Response(body,{headers}));
      return;
    } catch(error) {
      if(n===2 || error.name==='QuotaExceededError' || self.navigator.onLine===false) throw error;
      await delay(450*(n+1));
    }
  }
}
function storeFile(cache,url) {
  if(!pending.has(url)) pending.set(url,download(cache,url).finally(()=>pending.delete(url)));
  return pending.get(url);
}
async function pool(urls, job) {
  let index=0, failed;
  async function next() {
    while(!failed && index<urls.length) {
      const url=urls[index++];
      try { await job(url); } catch(error){ failed=error; }
    }
  }
  await Promise.all(Array.from({length:6},next));
  if(failed) throw failed;
}
const entries=async cache=>new Set((await cache.keys()).map(req=>req.url));
self.addEventListener('install',event=>event.waitUntil((async()=>{
  const cache=await caches.open(CACHE), found=await entries(cache);
  // During an upgrade keep the last complete game available until its replacement is ready.
  // Leave running games on their original worker until their windows close.
  const upgrading=!!self.registration.active;
  const previous=upgrading ? (await caches.keys()).filter(name=>name.startsWith(PREFIX)&&name!==CACHE) : [];
  await pool((upgrading?[...BOOK.keys()]:core).filter(url=>!found.has(url)), async url=>{
    if(BOOK.get(url).name.startsWith('media/')){
      for(const name of previous) {
        const response=await caches.match(url,{cacheName:name});
        if(response && response.status===200) {await cache.put(url,response);return}
      }
    }
    await storeFile(cache,url);
  });
})()));
self.addEventListener('activate',event=>event.waitUntil((async()=>{
  const stale=(await caches.keys()).filter(name=>name.startsWith(PREFIX)&&name!==CACHE);
  await Promise.all(stale.map(name=>caches.delete(name)));
  await self.clients.claim();
})()));

let task, snapshot;
async function announce(state,loaded,reason) {
  snapshot={type:'bt:offline',state,loaded,total:TOTAL,reason};
  const windows=await self.clients.matchAll({type:'window'});
  for(const client of windows)if(client.url.startsWith(ROOT))client.postMessage(snapshot);
}
// Checking the actual keys makes partial installs resumable and repairs evicted files.
async function prepare() {
  let loaded=0;
  try {
    const cache=await caches.open(CACHE), found=await entries(cache), missing=[];
    for(const [url,meta] of BOOK) if(found.has(url))loaded+=meta.size;else missing.push(url);
    if(missing.length) {
      if(self.navigator.onLine===false){await announce('paused',loaded,'network');return}
      await announce('saving',loaded);
      let last=0;
      await pool(missing,async url=>{
        await storeFile(cache,url);
        loaded+=BOOK.get(url).size;
        if(Date.now()-last>150){last=Date.now();await announce('saving',loaded)}
      });
      const current=await entries(cache);
      if(![...BOOK.keys()].every(url=>current.has(url))) throw Error('Incomplete cache');
    }
    await announce('ready',TOTAL);
  } catch(error) {await announce('paused',loaded,error.name==='QuotaExceededError'?'space':'network')}
}
self.addEventListener('message',event=>{
  if(event.data?.type!=='bt:prepare'||!event.source?.url.startsWith(ROOT))return;
  if(task && snapshot)event.source.postMessage(snapshot);
  if(!task)task=prepare().finally(()=>{task=null});
  event.waitUntil(task);
});

// Safari and Chromium often request just the first few bytes before playing an MP3.
async function rangeResponse(response,range) {
  const blob=await response.blob(), size=blob.size;
  const parts=/^bytes=(\d*)-(\d*)$/i.exec(range.trim());
  const invalid=()=>new Response(null,{status:416,headers:{'Content-Range':'bytes */'+size,'Accept-Ranges':'bytes'}});
  if(!parts || (!parts[1]&&!parts[2]))return invalid();
  const first=parts[1]?Number(parts[1]):Math.max(0,size-Number(parts[2]));
  const last=parts[1] && parts[2]?Math.min(Number(parts[2]),size-1):size-1;
  if(first>last || first>=size)return invalid();
  return new Response(blob.slice(first,last+1,blob.type),{status:206,statusText:'Partial Content',headers:{
    'Accept-Ranges':'bytes', 'Content-Range':'bytes '+first+'-'+last+'/'+size,
    'Content-Length':String(last-first+1),'Content-Type':blob.type || 'audio/mpeg'
  }});
}
self.addEventListener('fetch',event=>{
  const req=event.request;
  if(req.method!=='GET'||!req.url.startsWith(ROOT))return;
  const clean=new URL(req.url);clean.search='';clean.hash='';
  const url=clean.href===ROOT?ROOT+'index.html':clean.href;
  if(!BOOK.has(url))return;
  event.respondWith((async()=>{
    try {
      const cached=await caches.match(url,{cacheName:CACHE});
      if(cached) {
        const range=req.headers.get('Range');
        return range ? rangeResponse(cached,range) : cached;
      }
    } catch { /* Leave online play available if device storage is disabled. */ }
    return fetch(req);
  })());
});
