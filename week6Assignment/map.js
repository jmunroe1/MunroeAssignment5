var Main;

import Map from "https://js.arcgis.com/4.33/@arcgis/core/Map.js";
import Graphic from "https://js.arcgis.com/4.33/@arcgis/core/Graphic.js";
import GraphicsLayer from "https://js.arcgis.com/4.33/@arcgis/core/layers/GraphicsLayer.js";
import FeatureLayer from "https://js.arcgis.com/4.33/@arcgis/core/layers/FeatureLayer.js";
import ElevationLayer from "https://js.arcgis.com/4.33/@arcgis/core/layers/ElevationLayer.js";
import SceneView from "https://js.arcgis.com/4.33/@arcgis/core/views/SceneView.js";

Main = (function() {
    const layer = new ElevationLayer({
        url: "http://elevation3d.arcgis.com/arcgis/rest/services/WorldElevation3D/Terrain3D/ImageServer"
    });
    
    const map = new Map({
        basemap: "hybrid",
        ground: {
            layers: [layer]
         },
    });
    
    const view = new SceneView({
        container: "map",
        map: map,
        camera: {
            position: {
                x: -105.503,
                y: 44.270,
                z: 8000000
            },
            heading: 0,
            tilt: 15
        }
    });
                
    const initMap = function(){
        
        const symbolConfig = {
            "Undergraduate School": {
                color: [0, 128, 255],
                size: 20
            },
            "Graduate School": {
                color: [255, 0, 0],
                size: 22
            },
            "Hometown": {
                color: [0, 255, 0],
                size: 18
            },
            "Seasonal Work": {
                color: [255, 165, 0],
                size: 19
            }
        };

        const features = [];
        
        for (const [key, value] of Object.entries(myStuff)){
            const config = symbolConfig[key] || symbolConfig["Graduate School"];
            
            const feature = new Graphic({
                geometry: {
                    type: "point",
                    x: value.coord[0],
                    y: value.coord[1],
                    spatialReference: { wkid: 4326 }
                },
                attributes: {
                    ObjectID: Object.keys(myStuff).indexOf(key) + 1,
                    LocationType: key,
                    City: value.city,
                    State: value.state,
                    Description: `This is my ${key} in ${value.city}, ${value.state}.`
                }
            });
            
            features.push(feature);
        }

        const featureLayer = new FeatureLayer({
            title: "My Important Locations",
            fields: [
                { name: "ObjectID", type: "oid" },
                { name: "LocationType", type: "string" },
                { name: "City", type: "string" },
                { name: "State", type: "string" },
                { name: "Description", type: "string" }
            ],
            objectIdField: "ObjectID",
            geometryType: "point",
            spatialReference: { wkid: 4326 },
            source: features,
            
            renderer: {
                type: "unique-value",
                field: "LocationType",
                uniqueValueInfos: [
                    {
                        value: "Undergraduate School",
                        symbol: {
                            type: "simple-marker",
                            color: [0, 128, 255],
                            size: 20
                        }
                    },
                    {
                        value: "Graduate School",
                        symbol: {
                            type: "simple-marker",
                            color: [255, 0, 0],
                            size: 22
                        }
                    },
                    {
                        value: "Hometown",
                        symbol: {
                            type: "simple-marker",
                            color: [0, 255, 0],
                            size: 18
                        }
                    },
                    {
                        value: "Seasonal Work",
                        symbol: {
                            type: "simple-marker",
                            color: [255, 165, 0],
                            size: 19
                        }
                    }
                ]
            },

            featureReduction: {
                type: "cluster",
                clusterRadius: "100px",
                popupTemplate: {
                    title: "Cluster of {cluster_count} locations",
                    content: "This cluster contains {cluster_count} of my important locations."
                },
                symbol: {
                    type: "simple-marker",
                    color: [50, 50, 50],
                    size: 30,
                    outline: {
                        color: "white",
                        width: 2
                    }
                },
                labelingInfo: [{
                    deconflictionStrategy: "none",
                    labelExpressionInfo: {
                        expression: "$feature.cluster_count"
                    },
                    symbol: {
                        type: "text",
                        color: "white",
                        font: {
                            weight: "bold",
                            family: "Arial",
                            size: 12
                        }
                    },
                    labelPlacement: "center-center"
                }]
            },

            popupTemplate: {                                
                title: "{LocationType}",
                content: `
                    <b>Location:</b> {City}, {State}<br>
                    <b>Type:</b> {LocationType}<br>
                    <p>{Description}</p>
                `
            }
        });

        map.add(featureLayer);

        view.on("click", function(event) {
            view.hitTest(event).then(function(response) {
                if (response.results.length > 0) {
                    const graphic = response.results[0].graphic;
                    if (graphic && graphic.layer === featureLayer) {
                        view.goTo({
                            target: graphic.geometry,
                            zoom: 8
                        });
                    }
                }
            });
        });

        window.zoomToCity = function(cityKey) {
            const cityData = usCities[cityKey];
            if (cityData) {
                view.goTo({
                    center: [cityData.coord[0], cityData.coord[1]],
                    zoom: 10
                });
            }
        };
    };
                
    initMap();
                
    return {};
            
})();
