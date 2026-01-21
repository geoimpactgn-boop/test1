var wms_layers = [];


        var lyr_OpenStreetMap_0 = new ol.layer.Tile({
            'title': 'OpenStreetMap',
            'opacity': 1.000000,
            
            
            source: new ol.source.XYZ({
            attributions: ' ',
                url: 'https://tile.openstreetmap.org/{z}/{x}/{y}.png'
            })
        });
var format_Magasin_PDACG_GN_1 = new ol.format.GeoJSON();
var features_Magasin_PDACG_GN_1 = format_Magasin_PDACG_GN_1.readFeatures(json_Magasin_PDACG_GN_1, 
            {dataProjection: 'EPSG:4326', featureProjection: 'EPSG:3857'});
var jsonSource_Magasin_PDACG_GN_1 = new ol.source.Vector({
    attributions: ' ',
});
jsonSource_Magasin_PDACG_GN_1.addFeatures(features_Magasin_PDACG_GN_1);
var lyr_Magasin_PDACG_GN_1 = new ol.layer.Vector({
                declutter: false,
                source:jsonSource_Magasin_PDACG_GN_1, 
                style: style_Magasin_PDACG_GN_1,
                popuplayertitle: 'Magasin_PDACG_GN',
                interactive: true,
                title: '<img src="styles/legend/Magasin_PDACG_GN_1.png" /> Magasin_PDACG_GN'
            });
var format_Forage_PDACG_GN_2 = new ol.format.GeoJSON();
var features_Forage_PDACG_GN_2 = format_Forage_PDACG_GN_2.readFeatures(json_Forage_PDACG_GN_2, 
            {dataProjection: 'EPSG:4326', featureProjection: 'EPSG:3857'});
var jsonSource_Forage_PDACG_GN_2 = new ol.source.Vector({
    attributions: ' ',
});
jsonSource_Forage_PDACG_GN_2.addFeatures(features_Forage_PDACG_GN_2);
var lyr_Forage_PDACG_GN_2 = new ol.layer.Vector({
                declutter: false,
                source:jsonSource_Forage_PDACG_GN_2, 
                style: style_Forage_PDACG_GN_2,
                popuplayertitle: 'Forage_PDACG_GN',
                interactive: true,
                title: '<img src="styles/legend/Forage_PDACG_GN_2.png" /> Forage_PDACG_GN'
            });

lyr_OpenStreetMap_0.setVisible(true);lyr_Magasin_PDACG_GN_1.setVisible(true);lyr_Forage_PDACG_GN_2.setVisible(true);
var layersList = [lyr_OpenStreetMap_0,lyr_Magasin_PDACG_GN_1,lyr_Forage_PDACG_GN_2];
lyr_Magasin_PDACG_GN_1.set('fieldAliases', {'Type Infra': 'Type Infra', 'Pr�fectu': 'Pr�fectu', 'CR': 'CR', 'District': 'District', 'Localit�': 'Localit�', 'X': 'X', 'Y': 'Y', 'lat': 'lat', 'long': 'long', });
lyr_Forage_PDACG_GN_2.set('fieldAliases', {'Type_Ouvra': 'Type_Ouvra', 'Long_DD': 'Long_DD', 'Lat_DD': 'Lat_DD', 'NOM': 'NOM', });
lyr_Magasin_PDACG_GN_1.set('fieldImages', {'Type Infra': 'TextEdit', 'Pr�fectu': 'TextEdit', 'CR': 'TextEdit', 'District': 'TextEdit', 'Localit�': 'TextEdit', 'X': 'TextEdit', 'Y': 'TextEdit', 'lat': 'TextEdit', 'long': 'TextEdit', });
lyr_Forage_PDACG_GN_2.set('fieldImages', {'Type_Ouvra': 'TextEdit', 'Long_DD': 'TextEdit', 'Lat_DD': 'TextEdit', 'NOM': 'TextEdit', });
lyr_Magasin_PDACG_GN_1.set('fieldLabels', {'Type Infra': 'no label', 'Pr�fectu': 'no label', 'CR': 'no label', 'District': 'no label', 'Localit�': 'no label', 'X': 'no label', 'Y': 'no label', 'lat': 'no label', 'long': 'no label', });
lyr_Forage_PDACG_GN_2.set('fieldLabels', {'Type_Ouvra': 'no label', 'Long_DD': 'no label', 'Lat_DD': 'no label', 'NOM': 'no label', });
lyr_Forage_PDACG_GN_2.on('precompose', function(evt) {
    evt.context.globalCompositeOperation = 'normal';
});