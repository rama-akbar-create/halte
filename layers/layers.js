var wms_layers = [];


        var lyr_Positronretina_0 = new ol.layer.Tile({
            'title': 'Positron (retina)',
            'type':'base',
            'opacity': 1.000000,
            
            
            source: new ol.source.XYZ({
            attributions: '<a href="https://cartodb.com/basemaps/">Map tiles by CartoDB, under CC BY 3.0. Data by OpenStreetMap, under ODbL.</a>',
                url: 'https://a.basemaps.cartocdn.com/light_all/{z}/{x}/{y}@2x.png'
            })
        });
var format_batas_administrasi_fix_1 = new ol.format.GeoJSON();
var features_batas_administrasi_fix_1 = format_batas_administrasi_fix_1.readFeatures(json_batas_administrasi_fix_1, 
            {dataProjection: 'EPSG:4326', featureProjection: 'EPSG:3857'});
var jsonSource_batas_administrasi_fix_1 = new ol.source.Vector({
    attributions: ' ',
});
jsonSource_batas_administrasi_fix_1.addFeatures(features_batas_administrasi_fix_1);
var lyr_batas_administrasi_fix_1 = new ol.layer.Vector({
                declutter: false,
                source:jsonSource_batas_administrasi_fix_1, 
                style: style_batas_administrasi_fix_1,
                popuplayertitle: 'batas_administrasi_fix',
                interactive: false,
                title: '<img src="styles/legend/batas_administrasi_fix_1.png" /> batas_administrasi_fix'
            });
var format_jaringan_jalan_fix_2 = new ol.format.GeoJSON();
var features_jaringan_jalan_fix_2 = format_jaringan_jalan_fix_2.readFeatures(json_jaringan_jalan_fix_2, 
            {dataProjection: 'EPSG:4326', featureProjection: 'EPSG:3857'});
var jsonSource_jaringan_jalan_fix_2 = new ol.source.Vector({
    attributions: ' ',
});
jsonSource_jaringan_jalan_fix_2.addFeatures(features_jaringan_jalan_fix_2);
var lyr_jaringan_jalan_fix_2 = new ol.layer.Vector({
                declutter: false,
                source:jsonSource_jaringan_jalan_fix_2, 
                style: style_jaringan_jalan_fix_2,
                popuplayertitle: 'jaringan_jalan_fix',
                interactive: false,
                title: '<img src="styles/legend/jaringan_jalan_fix_2.png" /> jaringan_jalan_fix'
            });
var format_radius800m_3 = new ol.format.GeoJSON();
var features_radius800m_3 = format_radius800m_3.readFeatures(json_radius800m_3, 
            {dataProjection: 'EPSG:4326', featureProjection: 'EPSG:3857'});
var jsonSource_radius800m_3 = new ol.source.Vector({
    attributions: ' ',
});
jsonSource_radius800m_3.addFeatures(features_radius800m_3);
var lyr_radius800m_3 = new ol.layer.Vector({
                declutter: false,
                source:jsonSource_radius800m_3, 
                style: style_radius800m_3,
                popuplayertitle: 'radius800m',
                interactive: false,
                title: '<img src="styles/legend/radius800m_3.png" /> radius800m'
            });
var format_radius400m_4 = new ol.format.GeoJSON();
var features_radius400m_4 = format_radius400m_4.readFeatures(json_radius400m_4, 
            {dataProjection: 'EPSG:4326', featureProjection: 'EPSG:3857'});
var jsonSource_radius400m_4 = new ol.source.Vector({
    attributions: ' ',
});
jsonSource_radius400m_4.addFeatures(features_radius400m_4);
var lyr_radius400m_4 = new ol.layer.Vector({
                declutter: false,
                source:jsonSource_radius400m_4, 
                style: style_radius400m_4,
                popuplayertitle: 'radius400m',
                interactive: false,
                title: '<img src="styles/legend/radius400m_4.png" /> radius400m'
            });
var format_area_perumahan_terjangkau_5 = new ol.format.GeoJSON();
var features_area_perumahan_terjangkau_5 = format_area_perumahan_terjangkau_5.readFeatures(json_area_perumahan_terjangkau_5, 
            {dataProjection: 'EPSG:4326', featureProjection: 'EPSG:3857'});
var jsonSource_area_perumahan_terjangkau_5 = new ol.source.Vector({
    attributions: ' ',
});
jsonSource_area_perumahan_terjangkau_5.addFeatures(features_area_perumahan_terjangkau_5);
var lyr_area_perumahan_terjangkau_5 = new ol.layer.Vector({
                declutter: false,
                source:jsonSource_area_perumahan_terjangkau_5, 
                style: style_area_perumahan_terjangkau_5,
                popuplayertitle: 'area_perumahan_terjangkau',
                interactive: false,
                title: '<img src="styles/legend/area_perumahan_terjangkau_5.png" /> area_perumahan_terjangkau'
            });
var format_area_komersial_terjangkau2_6 = new ol.format.GeoJSON();
var features_area_komersial_terjangkau2_6 = format_area_komersial_terjangkau2_6.readFeatures(json_area_komersial_terjangkau2_6, 
            {dataProjection: 'EPSG:4326', featureProjection: 'EPSG:3857'});
var jsonSource_area_komersial_terjangkau2_6 = new ol.source.Vector({
    attributions: ' ',
});
jsonSource_area_komersial_terjangkau2_6.addFeatures(features_area_komersial_terjangkau2_6);
var lyr_area_komersial_terjangkau2_6 = new ol.layer.Vector({
                declutter: false,
                source:jsonSource_area_komersial_terjangkau2_6, 
                style: style_area_komersial_terjangkau2_6,
                popuplayertitle: 'area_komersial_terjangkau2',
                interactive: false,
                title: '<img src="styles/legend/area_komersial_terjangkau2_6.png" /> area_komersial_terjangkau2'
            });
var format_area_publik_terjangkau2_7 = new ol.format.GeoJSON();
var features_area_publik_terjangkau2_7 = format_area_publik_terjangkau2_7.readFeatures(json_area_publik_terjangkau2_7, 
            {dataProjection: 'EPSG:4326', featureProjection: 'EPSG:3857'});
var jsonSource_area_publik_terjangkau2_7 = new ol.source.Vector({
    attributions: ' ',
});
jsonSource_area_publik_terjangkau2_7.addFeatures(features_area_publik_terjangkau2_7);
var lyr_area_publik_terjangkau2_7 = new ol.layer.Vector({
                declutter: false,
                source:jsonSource_area_publik_terjangkau2_7, 
                style: style_area_publik_terjangkau2_7,
                popuplayertitle: 'area_publik_terjangkau2',
                interactive: false,
                title: '<img src="styles/legend/area_publik_terjangkau2_7.png" /> area_publik_terjangkau2'
            });
var format_halte_baruhalte_8 = new ol.format.GeoJSON();
var features_halte_baruhalte_8 = format_halte_baruhalte_8.readFeatures(json_halte_baruhalte_8, 
            {dataProjection: 'EPSG:4326', featureProjection: 'EPSG:3857'});
var jsonSource_halte_baruhalte_8 = new ol.source.Vector({
    attributions: ' ',
});
jsonSource_halte_baruhalte_8.addFeatures(features_halte_baruhalte_8);
var lyr_halte_baruhalte_8 = new ol.layer.Vector({
                declutter: false,
                source:jsonSource_halte_baruhalte_8, 
                style: style_halte_baruhalte_8,
                popuplayertitle: 'halte_baru — halte',
                interactive: true,
                title: '<img src="styles/legend/halte_baruhalte_8.png" /> halte_baru — halte'
            });

lyr_Positronretina_0.setVisible(true);lyr_batas_administrasi_fix_1.setVisible(true);lyr_jaringan_jalan_fix_2.setVisible(true);lyr_radius800m_3.setVisible(true);lyr_radius400m_4.setVisible(true);lyr_area_perumahan_terjangkau_5.setVisible(true);lyr_area_komersial_terjangkau2_6.setVisible(true);lyr_area_publik_terjangkau2_7.setVisible(true);lyr_halte_baruhalte_8.setVisible(true);
var layersList = [lyr_Positronretina_0,lyr_batas_administrasi_fix_1,lyr_jaringan_jalan_fix_2,lyr_radius800m_3,lyr_radius400m_4,lyr_area_perumahan_terjangkau_5,lyr_area_komersial_terjangkau2_6,lyr_area_publik_terjangkau2_7,lyr_halte_baruhalte_8];
lyr_batas_administrasi_fix_1.set('fieldAliases', {'OBJECTID': 'OBJECTID', 'WADMKD': 'WADMKD', 'WADMKC': 'WADMKC', 'WADMKK': 'WADMKK', 'WADMPR': 'WADMPR', 'SUMBER': 'SUMBER', 'LUASHA': 'LUASHA', 'Shape_Leng': 'Shape_Leng', 'Shape_Area': 'Shape_Area', 'luas': 'luas', });
lyr_jaringan_jalan_fix_2.set('fieldAliases', {'fid': 'fid', 'cat': 'cat', 'OBJECTID': 'OBJECTID', 'NAMOBJ': 'NAMOBJ', 'ORDE01': 'ORDE01', 'ORDE02': 'ORDE02', 'ORDE03': 'ORDE03', 'ORDE04': 'ORDE04', 'JNSRSR': 'JNSRSR', 'STSJRN': 'STSJRN', 'WADMPR': 'WADMPR', 'WADMKK': 'WADMKK', 'REMARK': 'REMARK', 'SBDATA': 'SBDATA', 'SHAPE_Leng': 'SHAPE_Leng', 'Shape_Le_1': 'Shape_Le_1', });
lyr_radius800m_3.set('fieldAliases', {'OBJECTID': 'OBJECTID', 'Name': 'Name', 'REMARK': 'REMARK', 'type': 'type', 'start': 'start', 'area': 'area', 'perimeter': 'perimeter', });
lyr_radius400m_4.set('fieldAliases', {'OBJECTID': 'OBJECTID', 'Name': 'Name', 'REMARK': 'REMARK', 'type': 'type', 'start': 'start', 'area': 'area', 'perimeter': 'perimeter', });
lyr_area_perumahan_terjangkau_5.set('fieldAliases', {'OBJECTID': 'OBJECTID', 'Name': 'Name', 'REMARK': 'REMARK', 'type': 'type', 'start': 'start', 'area': 'area', 'perimeter': 'perimeter', 'fid': 'fid', 'NAMZON': 'NAMZON', 'luas': 'luas', 'persentase': 'persentase', });
lyr_area_komersial_terjangkau2_6.set('fieldAliases', {'OBJECTID': 'OBJECTID', 'Name': 'Name', 'REMARK': 'REMARK', 'type': 'type', 'start': 'start', 'area': 'area', 'perimeter': 'perimeter', 'fid': 'fid', 'NAMZON': 'NAMZON', 'luas': 'luas', 'persentase': 'persentase', });
lyr_area_publik_terjangkau2_7.set('fieldAliases', {'OBJECTID': 'OBJECTID', 'Name': 'Name', 'REMARK': 'REMARK', 'type': 'type', 'start': 'start', 'area': 'area', 'perimeter': 'perimeter', 'fid': 'fid', 'NAMZON': 'NAMZON', 'luas': 'luas', 'persentase': 'persentase', });
lyr_halte_baruhalte_8.set('fieldAliases', {'fid': 'fid', 'Name': 'Name', 'area_publik_terjangkau2_luas': 'area_publik_terjangkau2_luas', 'area_komersial_terjangkau2_luas': 'area_komersial_terjangkau2_luas', 'area_perumahan_terjangkau_luas': 'area_perumahan_terjangkau_luas', 'foto': 'foto', });
lyr_batas_administrasi_fix_1.set('fieldImages', {'OBJECTID': '', 'WADMKD': '', 'WADMKC': '', 'WADMKK': '', 'WADMPR': '', 'SUMBER': '', 'LUASHA': '', 'Shape_Leng': '', 'Shape_Area': '', 'luas': '', });
lyr_jaringan_jalan_fix_2.set('fieldImages', {'fid': '', 'cat': '', 'OBJECTID': '', 'NAMOBJ': '', 'ORDE01': '', 'ORDE02': '', 'ORDE03': '', 'ORDE04': '', 'JNSRSR': '', 'STSJRN': '', 'WADMPR': '', 'WADMKK': '', 'REMARK': '', 'SBDATA': '', 'SHAPE_Leng': '', 'Shape_Le_1': '', });
lyr_radius800m_3.set('fieldImages', {'OBJECTID': '', 'Name': '', 'REMARK': '', 'type': '', 'start': '', 'area': '', 'perimeter': '', });
lyr_radius400m_4.set('fieldImages', {'OBJECTID': '', 'Name': '', 'REMARK': '', 'type': '', 'start': '', 'area': '', 'perimeter': '', });
lyr_area_perumahan_terjangkau_5.set('fieldImages', {'OBJECTID': '', 'Name': '', 'REMARK': '', 'type': '', 'start': '', 'area': '', 'perimeter': '', 'fid': '', 'NAMZON': '', 'luas': '', 'persentase': '', });
lyr_area_komersial_terjangkau2_6.set('fieldImages', {'OBJECTID': '', 'Name': '', 'REMARK': '', 'type': '', 'start': '', 'area': '', 'perimeter': '', 'fid': '', 'NAMZON': '', 'luas': '', 'persentase': '', });
lyr_area_publik_terjangkau2_7.set('fieldImages', {'OBJECTID': '', 'Name': '', 'REMARK': '', 'type': '', 'start': '', 'area': '', 'perimeter': '', 'fid': '', 'NAMZON': '', 'luas': '', 'persentase': '', });
lyr_halte_baruhalte_8.set('fieldImages', {'fid': 'TextEdit', 'Name': 'TextEdit', 'area_publik_terjangkau2_luas': 'TextEdit', 'area_komersial_terjangkau2_luas': 'TextEdit', 'area_perumahan_terjangkau_luas': 'TextEdit', 'foto': 'ExternalResource', });
lyr_batas_administrasi_fix_1.set('fieldLabels', {'OBJECTID': 'no label', 'WADMKD': 'no label', 'WADMKC': 'no label', 'WADMKK': 'no label', 'WADMPR': 'no label', 'SUMBER': 'no label', 'LUASHA': 'no label', 'Shape_Leng': 'no label', 'Shape_Area': 'no label', 'luas': 'no label', });
lyr_jaringan_jalan_fix_2.set('fieldLabels', {'fid': 'no label', 'cat': 'no label', 'OBJECTID': 'no label', 'NAMOBJ': 'no label', 'ORDE01': 'no label', 'ORDE02': 'no label', 'ORDE03': 'no label', 'ORDE04': 'no label', 'JNSRSR': 'no label', 'STSJRN': 'no label', 'WADMPR': 'no label', 'WADMKK': 'no label', 'REMARK': 'no label', 'SBDATA': 'no label', 'SHAPE_Leng': 'no label', 'Shape_Le_1': 'no label', });
lyr_radius800m_3.set('fieldLabels', {'OBJECTID': 'no label', 'Name': 'no label', 'REMARK': 'no label', 'type': 'no label', 'start': 'no label', 'area': 'no label', 'perimeter': 'no label', });
lyr_radius400m_4.set('fieldLabels', {'OBJECTID': 'inline label - always visible', 'Name': 'no label', 'REMARK': 'no label', 'type': 'no label', 'start': 'no label', 'area': 'no label', 'perimeter': 'no label', });
lyr_area_perumahan_terjangkau_5.set('fieldLabels', {'OBJECTID': 'no label', 'Name': 'no label', 'REMARK': 'no label', 'type': 'no label', 'start': 'no label', 'area': 'no label', 'perimeter': 'no label', 'fid': 'no label', 'NAMZON': 'no label', 'luas': 'no label', 'persentase': 'no label', });
lyr_area_komersial_terjangkau2_6.set('fieldLabels', {'OBJECTID': 'no label', 'Name': 'no label', 'REMARK': 'no label', 'type': 'no label', 'start': 'no label', 'area': 'no label', 'perimeter': 'no label', 'fid': 'no label', 'NAMZON': 'no label', 'luas': 'no label', 'persentase': 'no label', });
lyr_area_publik_terjangkau2_7.set('fieldLabels', {'OBJECTID': 'no label', 'Name': 'no label', 'REMARK': 'no label', 'type': 'no label', 'start': 'no label', 'area': 'no label', 'perimeter': 'no label', 'fid': 'no label', 'NAMZON': 'no label', 'luas': 'no label', 'persentase': 'no label', });
lyr_halte_baruhalte_8.set('fieldLabels', {'fid': 'no label', 'Name': 'inline label - always visible', 'area_publik_terjangkau2_luas': 'inline label - always visible', 'area_komersial_terjangkau2_luas': 'inline label - always visible', 'area_perumahan_terjangkau_luas': 'inline label - always visible', 'foto': 'hidden field', });
lyr_halte_baruhalte_8.on('precompose', function(evt) {
    evt.context.globalCompositeOperation = 'normal';
});