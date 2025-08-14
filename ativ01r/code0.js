gdjs.fase1Code = {};
gdjs.fase1Code.localVariables = [];
gdjs.fase1Code.GDnuvemObjects1= [];
gdjs.fase1Code.GDnuvemObjects2= [];
gdjs.fase1Code.GDchaoObjects1= [];
gdjs.fase1Code.GDchaoObjects2= [];
gdjs.fase1Code.GDpirataObjects1= [];
gdjs.fase1Code.GDpirataObjects2= [];
gdjs.fase1Code.GDplanta_9595mortalObjects1= [];
gdjs.fase1Code.GDplanta_9595mortalObjects2= [];
gdjs.fase1Code.GDpontosObjects1= [];
gdjs.fase1Code.GDpontosObjects2= [];
gdjs.fase1Code.GDpainelObjects1= [];
gdjs.fase1Code.GDpainelObjects2= [];
gdjs.fase1Code.GDvidaObjects1= [];
gdjs.fase1Code.GDvidaObjects2= [];
gdjs.fase1Code.GDmoedaObjects1= [];
gdjs.fase1Code.GDmoedaObjects2= [];
gdjs.fase1Code.GDbauObjects1= [];
gdjs.fase1Code.GDbauObjects2= [];


gdjs.fase1Code.mapOfGDgdjs_9546fase1Code_9546GDpirataObjects1Objects = Hashtable.newFrom({"pirata": gdjs.fase1Code.GDpirataObjects1});
gdjs.fase1Code.mapOfGDgdjs_9546fase1Code_9546GDmoedaObjects1Objects = Hashtable.newFrom({"moeda": gdjs.fase1Code.GDmoedaObjects1});
gdjs.fase1Code.mapOfGDgdjs_9546fase1Code_9546GDpirataObjects1Objects = Hashtable.newFrom({"pirata": gdjs.fase1Code.GDpirataObjects1});
gdjs.fase1Code.mapOfGDgdjs_9546fase1Code_9546GDplanta_95959595mortalObjects1Objects = Hashtable.newFrom({"planta_mortal": gdjs.fase1Code.GDplanta_9595mortalObjects1});
gdjs.fase1Code.mapOfGDgdjs_9546fase1Code_9546GDpirataObjects1Objects = Hashtable.newFrom({"pirata": gdjs.fase1Code.GDpirataObjects1});
gdjs.fase1Code.mapOfGDgdjs_9546fase1Code_9546GDbauObjects1Objects = Hashtable.newFrom({"bau": gdjs.fase1Code.GDbauObjects1});
gdjs.fase1Code.eventsList0 = function(runtimeScene) {

{


let isConditionTrue_0 = false;
{
gdjs.copyArray(runtimeScene.getObjects("pirata"), gdjs.fase1Code.GDpirataObjects1);
{gdjs.evtTools.camera.centerCamera(runtimeScene, (gdjs.fase1Code.GDpirataObjects1.length !== 0 ? gdjs.fase1Code.GDpirataObjects1[0] : null), true, "", 0);
}}

}


{

gdjs.copyArray(runtimeScene.getObjects("moeda"), gdjs.fase1Code.GDmoedaObjects1);
gdjs.copyArray(runtimeScene.getObjects("pirata"), gdjs.fase1Code.GDpirataObjects1);

let isConditionTrue_0 = false;
isConditionTrue_0 = false;
isConditionTrue_0 = gdjs.evtTools.object.hitBoxesCollisionTest(gdjs.fase1Code.mapOfGDgdjs_9546fase1Code_9546GDpirataObjects1Objects, gdjs.fase1Code.mapOfGDgdjs_9546fase1Code_9546GDmoedaObjects1Objects, false, runtimeScene, false);
if (isConditionTrue_0) {
/* Reuse gdjs.fase1Code.GDmoedaObjects1 */
gdjs.copyArray(runtimeScene.getObjects("pontos"), gdjs.fase1Code.GDpontosObjects1);
{for(var i = 0, len = gdjs.fase1Code.GDmoedaObjects1.length ;i < len;++i) {
    gdjs.fase1Code.GDmoedaObjects1[i].deleteFromScene(runtimeScene);
}
}{runtimeScene.getScene().getVariables().getFromIndex(0).add(1);
}{for(var i = 0, len = gdjs.fase1Code.GDpontosObjects1.length ;i < len;++i) {
    gdjs.fase1Code.GDpontosObjects1[i].getBehavior("Text").setText("PONTOS: " + runtimeScene.getScene().getVariables().getFromIndex(0).getAsString());
}
}}

}


{

gdjs.copyArray(runtimeScene.getObjects("pirata"), gdjs.fase1Code.GDpirataObjects1);
gdjs.copyArray(runtimeScene.getObjects("planta_mortal"), gdjs.fase1Code.GDplanta_9595mortalObjects1);

let isConditionTrue_0 = false;
isConditionTrue_0 = false;
isConditionTrue_0 = gdjs.evtTools.object.hitBoxesCollisionTest(gdjs.fase1Code.mapOfGDgdjs_9546fase1Code_9546GDpirataObjects1Objects, gdjs.fase1Code.mapOfGDgdjs_9546fase1Code_9546GDplanta_95959595mortalObjects1Objects, false, runtimeScene, false);
if (isConditionTrue_0) {
isConditionTrue_0 = false;
{isConditionTrue_0 = runtimeScene.getOnceTriggers().triggerOnce(18780276);
}
}
if (isConditionTrue_0) {
/* Reuse gdjs.fase1Code.GDpirataObjects1 */
gdjs.copyArray(runtimeScene.getObjects("vida"), gdjs.fase1Code.GDvidaObjects1);
{for(var i = 0, len = gdjs.fase1Code.GDpirataObjects1.length ;i < len;++i) {
    gdjs.fase1Code.GDpirataObjects1[i].setX(-(10));
}
}{for(var i = 0, len = gdjs.fase1Code.GDpirataObjects1.length ;i < len;++i) {
    gdjs.fase1Code.GDpirataObjects1[i].setY(131);
}
}{runtimeScene.getScene().getVariables().getFromIndex(1).sub(1);
}{for(var i = 0, len = gdjs.fase1Code.GDvidaObjects1.length ;i < len;++i) {
    gdjs.fase1Code.GDvidaObjects1[i].getBehavior("Text").setText("vida: " + runtimeScene.getScene().getVariables().getFromIndex(1).getAsString());
}
}}

}


{

gdjs.copyArray(runtimeScene.getObjects("bau"), gdjs.fase1Code.GDbauObjects1);
gdjs.copyArray(runtimeScene.getObjects("pirata"), gdjs.fase1Code.GDpirataObjects1);

let isConditionTrue_0 = false;
isConditionTrue_0 = false;
isConditionTrue_0 = gdjs.evtTools.object.hitBoxesCollisionTest(gdjs.fase1Code.mapOfGDgdjs_9546fase1Code_9546GDpirataObjects1Objects, gdjs.fase1Code.mapOfGDgdjs_9546fase1Code_9546GDbauObjects1Objects, false, runtimeScene, false);
if (isConditionTrue_0) {
{gdjs.evtTools.runtimeScene.replaceScene(runtimeScene, "vitoria", false);
}}

}


};

gdjs.fase1Code.func = function(runtimeScene) {
runtimeScene.getOnceTriggers().startNewFrame();

gdjs.fase1Code.GDnuvemObjects1.length = 0;
gdjs.fase1Code.GDnuvemObjects2.length = 0;
gdjs.fase1Code.GDchaoObjects1.length = 0;
gdjs.fase1Code.GDchaoObjects2.length = 0;
gdjs.fase1Code.GDpirataObjects1.length = 0;
gdjs.fase1Code.GDpirataObjects2.length = 0;
gdjs.fase1Code.GDplanta_9595mortalObjects1.length = 0;
gdjs.fase1Code.GDplanta_9595mortalObjects2.length = 0;
gdjs.fase1Code.GDpontosObjects1.length = 0;
gdjs.fase1Code.GDpontosObjects2.length = 0;
gdjs.fase1Code.GDpainelObjects1.length = 0;
gdjs.fase1Code.GDpainelObjects2.length = 0;
gdjs.fase1Code.GDvidaObjects1.length = 0;
gdjs.fase1Code.GDvidaObjects2.length = 0;
gdjs.fase1Code.GDmoedaObjects1.length = 0;
gdjs.fase1Code.GDmoedaObjects2.length = 0;
gdjs.fase1Code.GDbauObjects1.length = 0;
gdjs.fase1Code.GDbauObjects2.length = 0;

gdjs.fase1Code.eventsList0(runtimeScene);
gdjs.fase1Code.GDnuvemObjects1.length = 0;
gdjs.fase1Code.GDnuvemObjects2.length = 0;
gdjs.fase1Code.GDchaoObjects1.length = 0;
gdjs.fase1Code.GDchaoObjects2.length = 0;
gdjs.fase1Code.GDpirataObjects1.length = 0;
gdjs.fase1Code.GDpirataObjects2.length = 0;
gdjs.fase1Code.GDplanta_9595mortalObjects1.length = 0;
gdjs.fase1Code.GDplanta_9595mortalObjects2.length = 0;
gdjs.fase1Code.GDpontosObjects1.length = 0;
gdjs.fase1Code.GDpontosObjects2.length = 0;
gdjs.fase1Code.GDpainelObjects1.length = 0;
gdjs.fase1Code.GDpainelObjects2.length = 0;
gdjs.fase1Code.GDvidaObjects1.length = 0;
gdjs.fase1Code.GDvidaObjects2.length = 0;
gdjs.fase1Code.GDmoedaObjects1.length = 0;
gdjs.fase1Code.GDmoedaObjects2.length = 0;
gdjs.fase1Code.GDbauObjects1.length = 0;
gdjs.fase1Code.GDbauObjects2.length = 0;


return;

}

gdjs['fase1Code'] = gdjs.fase1Code;
