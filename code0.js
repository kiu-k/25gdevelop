gdjs.playCode = {};
gdjs.playCode.localVariables = [];
gdjs.playCode.GDbgObjects1= [];
gdjs.playCode.GDbgObjects2= [];
gdjs.playCode.GDplatformObjects1= [];
gdjs.playCode.GDplatformObjects2= [];
gdjs.playCode.GDplayerObjects1= [];
gdjs.playCode.GDplayerObjects2= [];
gdjs.playCode.GDCoin_9595GoldObjects1= [];
gdjs.playCode.GDCoin_9595GoldObjects2= [];
gdjs.playCode.GDscore_9595imgObjects1= [];
gdjs.playCode.GDscore_9595imgObjects2= [];
gdjs.playCode.GDscoreObjects1= [];
gdjs.playCode.GDscoreObjects2= [];
gdjs.playCode.GDenemyObjects1= [];
gdjs.playCode.GDenemyObjects2= [];
gdjs.playCode.GDendObjects1= [];
gdjs.playCode.GDendObjects2= [];


gdjs.playCode.mapOfGDgdjs_9546playCode_9546GDplayerObjects1Objects = Hashtable.newFrom({"player": gdjs.playCode.GDplayerObjects1});
gdjs.playCode.mapOfGDgdjs_9546playCode_9546GDenemyObjects1Objects = Hashtable.newFrom({"enemy": gdjs.playCode.GDenemyObjects1});
gdjs.playCode.mapOfGDgdjs_9546playCode_9546GDplayerObjects1Objects = Hashtable.newFrom({"player": gdjs.playCode.GDplayerObjects1});
gdjs.playCode.mapOfGDgdjs_9546playCode_9546GDCoin_95959595GoldObjects1Objects = Hashtable.newFrom({"Coin_Gold": gdjs.playCode.GDCoin_9595GoldObjects1});
gdjs.playCode.mapOfGDgdjs_9546playCode_9546GDplayerObjects1Objects = Hashtable.newFrom({"player": gdjs.playCode.GDplayerObjects1});
gdjs.playCode.mapOfGDgdjs_9546playCode_9546GDendObjects1Objects = Hashtable.newFrom({"end": gdjs.playCode.GDendObjects1});
gdjs.playCode.eventsList0 = function(runtimeScene) {

{

gdjs.copyArray(runtimeScene.getObjects("player"), gdjs.playCode.GDplayerObjects1);

let isConditionTrue_0 = false;
isConditionTrue_0 = false;
for (var i = 0, k = 0, l = gdjs.playCode.GDplayerObjects1.length;i<l;++i) {
    if ( gdjs.playCode.GDplayerObjects1[i].getBehavior("PlatformerObject").isMovingEvenALittle() ) {
        isConditionTrue_0 = true;
        gdjs.playCode.GDplayerObjects1[k] = gdjs.playCode.GDplayerObjects1[i];
        ++k;
    }
}
gdjs.playCode.GDplayerObjects1.length = k;
if (isConditionTrue_0) {
isConditionTrue_0 = false;
{isConditionTrue_0 = runtimeScene.getOnceTriggers().triggerOnce(10934692);
}
}
if (isConditionTrue_0) {
/* Reuse gdjs.playCode.GDplayerObjects1 */
{for(var i = 0, len = gdjs.playCode.GDplayerObjects1.length ;i < len;++i) {
    gdjs.playCode.GDplayerObjects1[i].getBehavior("Animation").setAnimationIndex(1);
}
}
}

}


{

gdjs.copyArray(runtimeScene.getObjects("player"), gdjs.playCode.GDplayerObjects1);

let isConditionTrue_0 = false;
isConditionTrue_0 = false;
for (var i = 0, k = 0, l = gdjs.playCode.GDplayerObjects1.length;i<l;++i) {
    if ( !(gdjs.playCode.GDplayerObjects1[i].getBehavior("PlatformerObject").isMovingEvenALittle()) ) {
        isConditionTrue_0 = true;
        gdjs.playCode.GDplayerObjects1[k] = gdjs.playCode.GDplayerObjects1[i];
        ++k;
    }
}
gdjs.playCode.GDplayerObjects1.length = k;
if (isConditionTrue_0) {
isConditionTrue_0 = false;
{isConditionTrue_0 = runtimeScene.getOnceTriggers().triggerOnce(10935092);
}
}
if (isConditionTrue_0) {
/* Reuse gdjs.playCode.GDplayerObjects1 */
{for(var i = 0, len = gdjs.playCode.GDplayerObjects1.length ;i < len;++i) {
    gdjs.playCode.GDplayerObjects1[i].getBehavior("Animation").setAnimationIndex(0);
}
}
}

}


{

gdjs.copyArray(runtimeScene.getObjects("player"), gdjs.playCode.GDplayerObjects1);

let isConditionTrue_0 = false;
isConditionTrue_0 = false;
for (var i = 0, k = 0, l = gdjs.playCode.GDplayerObjects1.length;i<l;++i) {
    if ( gdjs.playCode.GDplayerObjects1[i].getBehavior("PlatformerObject").isUsingControl("Left") ) {
        isConditionTrue_0 = true;
        gdjs.playCode.GDplayerObjects1[k] = gdjs.playCode.GDplayerObjects1[i];
        ++k;
    }
}
gdjs.playCode.GDplayerObjects1.length = k;
if (isConditionTrue_0) {
/* Reuse gdjs.playCode.GDplayerObjects1 */
{for(var i = 0, len = gdjs.playCode.GDplayerObjects1.length ;i < len;++i) {
    gdjs.playCode.GDplayerObjects1[i].getBehavior("Flippable").flipX(true);
}
}
}

}


{

gdjs.copyArray(runtimeScene.getObjects("player"), gdjs.playCode.GDplayerObjects1);

let isConditionTrue_0 = false;
isConditionTrue_0 = false;
for (var i = 0, k = 0, l = gdjs.playCode.GDplayerObjects1.length;i<l;++i) {
    if ( gdjs.playCode.GDplayerObjects1[i].getBehavior("PlatformerObject").isUsingControl("Right") ) {
        isConditionTrue_0 = true;
        gdjs.playCode.GDplayerObjects1[k] = gdjs.playCode.GDplayerObjects1[i];
        ++k;
    }
}
gdjs.playCode.GDplayerObjects1.length = k;
if (isConditionTrue_0) {
/* Reuse gdjs.playCode.GDplayerObjects1 */
{for(var i = 0, len = gdjs.playCode.GDplayerObjects1.length ;i < len;++i) {
    gdjs.playCode.GDplayerObjects1[i].getBehavior("Flippable").flipX(false);
}
}
}

}


{

gdjs.copyArray(runtimeScene.getObjects("player"), gdjs.playCode.GDplayerObjects1);

let isConditionTrue_0 = false;
isConditionTrue_0 = false;
for (var i = 0, k = 0, l = gdjs.playCode.GDplayerObjects1.length;i<l;++i) {
    if ( gdjs.playCode.GDplayerObjects1[i].getY() > 1080 ) {
        isConditionTrue_0 = true;
        gdjs.playCode.GDplayerObjects1[k] = gdjs.playCode.GDplayerObjects1[i];
        ++k;
    }
}
gdjs.playCode.GDplayerObjects1.length = k;
if (isConditionTrue_0) {
/* Reuse gdjs.playCode.GDplayerObjects1 */
{for(var i = 0, len = gdjs.playCode.GDplayerObjects1.length ;i < len;++i) {
    gdjs.playCode.GDplayerObjects1[i].setPosition(-(40),799);
}
}
}

}


{

gdjs.copyArray(runtimeScene.getObjects("enemy"), gdjs.playCode.GDenemyObjects1);
gdjs.copyArray(runtimeScene.getObjects("player"), gdjs.playCode.GDplayerObjects1);

let isConditionTrue_0 = false;
isConditionTrue_0 = false;
isConditionTrue_0 = gdjs.evtTools.object.hitBoxesCollisionTest(gdjs.playCode.mapOfGDgdjs_9546playCode_9546GDplayerObjects1Objects, gdjs.playCode.mapOfGDgdjs_9546playCode_9546GDenemyObjects1Objects, false, runtimeScene, false);
if (isConditionTrue_0) {
/* Reuse gdjs.playCode.GDplayerObjects1 */
{for(var i = 0, len = gdjs.playCode.GDplayerObjects1.length ;i < len;++i) {
    gdjs.playCode.GDplayerObjects1[i].setPosition(-(40),799);
}
}
}

}


{

gdjs.copyArray(runtimeScene.getObjects("Coin_Gold"), gdjs.playCode.GDCoin_9595GoldObjects1);
gdjs.copyArray(runtimeScene.getObjects("player"), gdjs.playCode.GDplayerObjects1);

let isConditionTrue_0 = false;
isConditionTrue_0 = false;
isConditionTrue_0 = gdjs.evtTools.object.hitBoxesCollisionTest(gdjs.playCode.mapOfGDgdjs_9546playCode_9546GDplayerObjects1Objects, gdjs.playCode.mapOfGDgdjs_9546playCode_9546GDCoin_95959595GoldObjects1Objects, false, runtimeScene, false);
if (isConditionTrue_0) {
/* Reuse gdjs.playCode.GDCoin_9595GoldObjects1 */
gdjs.copyArray(runtimeScene.getObjects("score"), gdjs.playCode.GDscoreObjects1);
{for(var i = 0, len = gdjs.playCode.GDCoin_9595GoldObjects1.length ;i < len;++i) {
    gdjs.playCode.GDCoin_9595GoldObjects1[i].deleteFromScene(runtimeScene);
}
}
{runtimeScene.getGame().getVariables().getFromIndex(0).add(1);
}
{for(var i = 0, len = gdjs.playCode.GDscoreObjects1.length ;i < len;++i) {
    gdjs.playCode.GDscoreObjects1[i].getBehavior("Text").setText(gdjs.evtTools.variable.getVariableString(runtimeScene.getGame().getVariables().getFromIndex(0)));
}
}
}

}


{

gdjs.copyArray(runtimeScene.getObjects("end"), gdjs.playCode.GDendObjects1);
gdjs.copyArray(runtimeScene.getObjects("player"), gdjs.playCode.GDplayerObjects1);

let isConditionTrue_0 = false;
isConditionTrue_0 = false;
isConditionTrue_0 = gdjs.evtTools.object.hitBoxesCollisionTest(gdjs.playCode.mapOfGDgdjs_9546playCode_9546GDplayerObjects1Objects, gdjs.playCode.mapOfGDgdjs_9546playCode_9546GDendObjects1Objects, false, runtimeScene, false);
if (isConditionTrue_0) {
{gdjs.evtTools.runtimeScene.replaceScene(runtimeScene, "end", false);
}
}

}


};

gdjs.playCode.func = function(runtimeScene) {
runtimeScene.getOnceTriggers().startNewFrame();

gdjs.playCode.GDbgObjects1.length = 0;
gdjs.playCode.GDbgObjects2.length = 0;
gdjs.playCode.GDplatformObjects1.length = 0;
gdjs.playCode.GDplatformObjects2.length = 0;
gdjs.playCode.GDplayerObjects1.length = 0;
gdjs.playCode.GDplayerObjects2.length = 0;
gdjs.playCode.GDCoin_9595GoldObjects1.length = 0;
gdjs.playCode.GDCoin_9595GoldObjects2.length = 0;
gdjs.playCode.GDscore_9595imgObjects1.length = 0;
gdjs.playCode.GDscore_9595imgObjects2.length = 0;
gdjs.playCode.GDscoreObjects1.length = 0;
gdjs.playCode.GDscoreObjects2.length = 0;
gdjs.playCode.GDenemyObjects1.length = 0;
gdjs.playCode.GDenemyObjects2.length = 0;
gdjs.playCode.GDendObjects1.length = 0;
gdjs.playCode.GDendObjects2.length = 0;

gdjs.playCode.eventsList0(runtimeScene);
gdjs.playCode.GDbgObjects1.length = 0;
gdjs.playCode.GDbgObjects2.length = 0;
gdjs.playCode.GDplatformObjects1.length = 0;
gdjs.playCode.GDplatformObjects2.length = 0;
gdjs.playCode.GDplayerObjects1.length = 0;
gdjs.playCode.GDplayerObjects2.length = 0;
gdjs.playCode.GDCoin_9595GoldObjects1.length = 0;
gdjs.playCode.GDCoin_9595GoldObjects2.length = 0;
gdjs.playCode.GDscore_9595imgObjects1.length = 0;
gdjs.playCode.GDscore_9595imgObjects2.length = 0;
gdjs.playCode.GDscoreObjects1.length = 0;
gdjs.playCode.GDscoreObjects2.length = 0;
gdjs.playCode.GDenemyObjects1.length = 0;
gdjs.playCode.GDenemyObjects2.length = 0;
gdjs.playCode.GDendObjects1.length = 0;
gdjs.playCode.GDendObjects2.length = 0;


return;

}

gdjs['playCode'] = gdjs.playCode;
