var wms_layers = [];


        var lyr_OpenStreetMap_0 = new ol.layer.Tile({
            'title': 'OpenStreetMap',
            'opacity': 1.000000,
            
            
            source: new ol.source.XYZ({
            attributions: ' ',
                url: 'https://tile.openstreetmap.org/{z}/{x}/{y}.png'
            })
        });
var format_RegionXIAdminboundary_1 = new ol.format.GeoJSON();
var features_RegionXIAdminboundary_1 = format_RegionXIAdminboundary_1.readFeatures(json_RegionXIAdminboundary_1, 
            {dataProjection: 'EPSG:4326', featureProjection: 'EPSG:3857'});
var jsonSource_RegionXIAdminboundary_1 = new ol.source.Vector({
    attributions: ' ',
});
jsonSource_RegionXIAdminboundary_1.addFeatures(features_RegionXIAdminboundary_1);
var lyr_RegionXIAdminboundary_1 = new ol.layer.Vector({
                declutter: false,
                source:jsonSource_RegionXIAdminboundary_1, 
                style: style_RegionXIAdminboundary_1,
                popuplayertitle: 'Region XI Admin boundary',
                interactive: true,
                title: '<img src="styles/legend/RegionXIAdminboundary_1.png" /> Region XI Admin boundary'
            });
var format_PTO_September2025_2 = new ol.format.GeoJSON();
var features_PTO_September2025_2 = format_PTO_September2025_2.readFeatures(json_PTO_September2025_2, 
            {dataProjection: 'EPSG:4326', featureProjection: 'EPSG:3857'});
var jsonSource_PTO_September2025_2 = new ol.source.Vector({
    attributions: ' ',
});
jsonSource_PTO_September2025_2.addFeatures(features_PTO_September2025_2);
var lyr_PTO_September2025_2 = new ol.layer.Vector({
                declutter: false,
                source:jsonSource_PTO_September2025_2, 
                style: style_PTO_September2025_2,
                popuplayertitle: 'PTO_September2025',
                interactive: true,
                title: '<img src="styles/legend/PTO_September2025_2.png" /> PTO_September2025'
            });

lyr_OpenStreetMap_0.setVisible(true);lyr_RegionXIAdminboundary_1.setVisible(true);lyr_PTO_September2025_2.setVisible(true);
var layersList = [lyr_OpenStreetMap_0,lyr_RegionXIAdminboundary_1,lyr_PTO_September2025_2];
lyr_RegionXIAdminboundary_1.set('fieldAliases', {'ID': 'ID', 'ID2': 'ID2', 'Reg_PSGC20': 'Reg_PSGC20', 'Reg_Name': 'Reg_Name', 'Pro_PSGC20': 'Pro_PSGC20', 'Pro_Name': 'Pro_Name', 'Mun_PSGC20': 'Mun_PSGC20', 'Mun_Name': 'Mun_Name', });
lyr_PTO_September2025_2.set('fieldAliases', {'Name of Es': 'Name of Es', 'Address': 'Address', 'Latitude': 'Latitude', 'Longitude': 'Longitude', 'Permit No.': 'Permit No.', 'Date of Is': 'Date of Is', 'Date of Ex': 'Date of Ex', 'Air Pollut': 'Air Pollut', });
lyr_RegionXIAdminboundary_1.set('fieldImages', {'ID': 'TextEdit', 'ID2': 'TextEdit', 'Reg_PSGC20': 'TextEdit', 'Reg_Name': 'TextEdit', 'Pro_PSGC20': 'TextEdit', 'Pro_Name': 'TextEdit', 'Mun_PSGC20': 'TextEdit', 'Mun_Name': 'TextEdit', });
lyr_PTO_September2025_2.set('fieldImages', {'Name of Es': 'TextEdit', 'Address': 'TextEdit', 'Latitude': 'TextEdit', 'Longitude': 'TextEdit', 'Permit No.': 'TextEdit', 'Date of Is': 'TextEdit', 'Date of Ex': 'TextEdit', 'Air Pollut': 'TextEdit', });
lyr_RegionXIAdminboundary_1.set('fieldLabels', {'ID': 'no label', 'ID2': 'inline label - always visible', 'Reg_PSGC20': 'inline label - always visible', 'Reg_Name': 'no label', 'Pro_PSGC20': 'no label', 'Pro_Name': 'no label', 'Mun_PSGC20': 'no label', 'Mun_Name': 'no label', });
lyr_PTO_September2025_2.set('fieldLabels', {'Name of Es': 'no label', 'Address': 'no label', 'Latitude': 'no label', 'Longitude': 'no label', 'Permit No.': 'no label', 'Date of Is': 'no label', 'Date of Ex': 'no label', 'Air Pollut': 'no label', });
lyr_PTO_September2025_2.on('precompose', function(evt) {
    evt.context.globalCompositeOperation = 'normal';
});