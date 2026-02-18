var wms_layers = [];


        var lyr_gogle_satelit_0 = new ol.layer.Tile({
            'title': 'gogle_satelit',
            'opacity': 1.000000,
            
            
            source: new ol.source.XYZ({
            attributions: ' ',
                url: 'http://mt0.google.com/vt/lyrs=s&hl=en&x={x}&y={y}&z={z}'
            })
        });

        var lyr_gogle_hybrid_1 = new ol.layer.Tile({
            'title': 'gogle_hybrid',
            'opacity': 1.000000,
            
            
            source: new ol.source.XYZ({
            attributions: ' ',
                url: 'http://mt0.google.com/vt/lyrs=y&hl=en&x={x}&y={y}&z={z}'
            })
        });
var format_batas_admin_kelurahan_polygon_2 = new ol.format.GeoJSON();
var features_batas_admin_kelurahan_polygon_2 = format_batas_admin_kelurahan_polygon_2.readFeatures(json_batas_admin_kelurahan_polygon_2, 
            {dataProjection: 'EPSG:4326', featureProjection: 'EPSG:3857'});
var jsonSource_batas_admin_kelurahan_polygon_2 = new ol.source.Vector({
    attributions: ' ',
});
jsonSource_batas_admin_kelurahan_polygon_2.addFeatures(features_batas_admin_kelurahan_polygon_2);
var lyr_batas_admin_kelurahan_polygon_2 = new ol.layer.Vector({
                declutter: false,
                source:jsonSource_batas_admin_kelurahan_polygon_2, 
                style: style_batas_admin_kelurahan_polygon_2,
                popuplayertitle: 'batas_admin_kelurahan_polygon',
                interactive: true,
                title: '<img src="styles/legend/batas_admin_kelurahan_polygon_2.png" /> batas_admin_kelurahan_polygon'
            });
var format_Drainase_kec_MetroTimur_3 = new ol.format.GeoJSON();
var features_Drainase_kec_MetroTimur_3 = format_Drainase_kec_MetroTimur_3.readFeatures(json_Drainase_kec_MetroTimur_3, 
            {dataProjection: 'EPSG:4326', featureProjection: 'EPSG:3857'});
var jsonSource_Drainase_kec_MetroTimur_3 = new ol.source.Vector({
    attributions: ' ',
});
jsonSource_Drainase_kec_MetroTimur_3.addFeatures(features_Drainase_kec_MetroTimur_3);
var lyr_Drainase_kec_MetroTimur_3 = new ol.layer.Vector({
                declutter: false,
                source:jsonSource_Drainase_kec_MetroTimur_3, 
                style: style_Drainase_kec_MetroTimur_3,
                popuplayertitle: 'Drainase_kec_MetroTimur',
                interactive: true,
                title: '<img src="styles/legend/Drainase_kec_MetroTimur_3.png" /> Drainase_kec_MetroTimur'
            });
var format_drainase_4 = new ol.format.GeoJSON();
var features_drainase_4 = format_drainase_4.readFeatures(json_drainase_4, 
            {dataProjection: 'EPSG:4326', featureProjection: 'EPSG:3857'});
var jsonSource_drainase_4 = new ol.source.Vector({
    attributions: ' ',
});
jsonSource_drainase_4.addFeatures(features_drainase_4);
var lyr_drainase_4 = new ol.layer.Vector({
                declutter: false,
                source:jsonSource_drainase_4, 
                style: style_drainase_4,
                popuplayertitle: 'drainase',
                interactive: true,
                title: '<img src="styles/legend/drainase_4.png" /> drainase'
            });

lyr_gogle_satelit_0.setVisible(true);lyr_gogle_hybrid_1.setVisible(true);lyr_batas_admin_kelurahan_polygon_2.setVisible(false);lyr_Drainase_kec_MetroTimur_3.setVisible(false);lyr_drainase_4.setVisible(true);
var layersList = [lyr_gogle_satelit_0,lyr_gogle_hybrid_1,lyr_batas_admin_kelurahan_polygon_2,lyr_Drainase_kec_MetroTimur_3,lyr_drainase_4];
lyr_batas_admin_kelurahan_polygon_2.set('fieldAliases', {'WADMKC': 'WADMKC', 'WADMKD': 'WADMKD', 'WADMKK': 'WADMKK', 'WADMPR': 'WADMPR', });
lyr_Drainase_kec_MetroTimur_3.set('fieldAliases', {'GM_LAYER': 'GM_LAYER', 'GM_TYPE': 'GM_TYPE', 'LAYER': 'LAYER', 'ELEVATION': 'ELEVATION', });
lyr_drainase_4.set('fieldAliases', {'Id': 'Id', 'lebar_cm': 'lebar atas (Cm)', 'tinggi_cm': 'tinggi (Cm)', 'lebara_cm': 'lebar bawah (Cm)', 'kondisi': 'kondisi drainase', 'tipe': 'tipe drainase', 'fisik': 'kondisi fisik drainase', 'foto': 'foto', });
lyr_batas_admin_kelurahan_polygon_2.set('fieldImages', {'WADMKC': 'TextEdit', 'WADMKD': 'TextEdit', 'WADMKK': 'TextEdit', 'WADMPR': 'TextEdit', });
lyr_Drainase_kec_MetroTimur_3.set('fieldImages', {'GM_LAYER': 'TextEdit', 'GM_TYPE': 'TextEdit', 'LAYER': 'TextEdit', 'ELEVATION': 'TextEdit', });
lyr_drainase_4.set('fieldImages', {'Id': 'Range', 'lebar_cm': 'TextEdit', 'tinggi_cm': 'TextEdit', 'lebara_cm': 'TextEdit', 'kondisi': 'TextEdit', 'tipe': 'TextEdit', 'fisik': 'TextEdit', 'foto': 'ExternalResource', });
lyr_batas_admin_kelurahan_polygon_2.set('fieldLabels', {'WADMKC': 'inline label - always visible', 'WADMKD': 'inline label - always visible', 'WADMKK': 'inline label - always visible', 'WADMPR': 'inline label - always visible', });
lyr_Drainase_kec_MetroTimur_3.set('fieldLabels', {'GM_LAYER': 'inline label - always visible', 'GM_TYPE': 'inline label - always visible', 'LAYER': 'inline label - always visible', 'ELEVATION': 'inline label - always visible', });
lyr_drainase_4.set('fieldLabels', {'Id': 'inline label - always visible', 'lebar_cm': 'inline label - always visible', 'tinggi_cm': 'inline label - always visible', 'lebara_cm': 'inline label - always visible', 'kondisi': 'inline label - always visible', 'tipe': 'inline label - always visible', 'fisik': 'inline label - always visible', 'foto': 'inline label - always visible', });
lyr_drainase_4.on('precompose', function(evt) {
    evt.context.globalCompositeOperation = 'normal';
});