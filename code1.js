gdjs.level2Code = {};
gdjs.level2Code.localVariables = [];
gdjs.level2Code.idToCallbackMap = new Map();
gdjs.level2Code.GDNewSprite2Objects1= [];
gdjs.level2Code.GDNewSprite2Objects2= [];
gdjs.level2Code.GDNewSprite3Objects1= [];
gdjs.level2Code.GDNewSprite3Objects2= [];
gdjs.level2Code.GDNewSprite4Objects1= [];
gdjs.level2Code.GDNewSprite4Objects2= [];
gdjs.level2Code.GDNewSpriteObjects1= [];
gdjs.level2Code.GDNewSpriteObjects2= [];
gdjs.level2Code.GDNewSprite5Objects1= [];
gdjs.level2Code.GDNewSprite5Objects2= [];
gdjs.level2Code.GDNewSprite6Objects1= [];
gdjs.level2Code.GDNewSprite6Objects2= [];
gdjs.level2Code.GDNewSprite7Objects1= [];
gdjs.level2Code.GDNewSprite7Objects2= [];
gdjs.level2Code.GD_951041_951083_951086_951082Objects1= [];
gdjs.level2Code.GD_951041_951083_951086_951082Objects2= [];
gdjs.level2Code.GDPlayerObjects1= [];
gdjs.level2Code.GDPlayerObjects2= [];
gdjs.level2Code.GDCoinObjects1= [];
gdjs.level2Code.GDCoinObjects2= [];
gdjs.level2Code.GDCoinTextObjects1= [];
gdjs.level2Code.GDCoinTextObjects2= [];
gdjs.level2Code.GDNewSprite2Objects1= [];
gdjs.level2Code.GDNewSprite2Objects2= [];


gdjs.level2Code.eventsList0 = function(runtimeScene) {

{

/* Reuse gdjs.level2Code.GDPlayerObjects1 */

let isConditionTrue_0 = false;
isConditionTrue_0 = false;
for (var i = 0, k = 0, l = gdjs.level2Code.GDPlayerObjects1.length;i<l;++i) {
    if ( gdjs.level2Code.GDPlayerObjects1[i].getBehavior("PlatformerObject").isJumping() ) {
        isConditionTrue_0 = true;
        gdjs.level2Code.GDPlayerObjects1[k] = gdjs.level2Code.GDPlayerObjects1[i];
        ++k;
    }
}
gdjs.level2Code.GDPlayerObjects1.length = k;
if (isConditionTrue_0) {
/* Reuse gdjs.level2Code.GDPlayerObjects1 */
{for(var i = 0, len = gdjs.level2Code.GDPlayerObjects1.length ;i < len;++i) {
    gdjs.level2Code.GDPlayerObjects1[i].getBehavior("Animation").setAnimationIndex(2);
}
}
}

}


};gdjs.level2Code.mapOfGDgdjs_9546level2Code_9546GDPlayerObjects1Objects = Hashtable.newFrom({"Player": gdjs.level2Code.GDPlayerObjects1});
gdjs.level2Code.mapOfGDgdjs_9546level2Code_9546GDNewSprite4Objects1Objects = Hashtable.newFrom({"NewSprite4": gdjs.level2Code.GDNewSprite4Objects1});
gdjs.level2Code.asyncCallback11489628 = function (runtimeScene, asyncObjectsList) {
asyncObjectsList.restoreLocalVariablesContainers(gdjs.level2Code.localVariables);
gdjs.copyArray(asyncObjectsList.getObjects("Player"), gdjs.level2Code.GDPlayerObjects2);

{for(var i = 0, len = gdjs.level2Code.GDPlayerObjects2.length ;i < len;++i) {
    gdjs.level2Code.GDPlayerObjects2[i].setPosition(190,424);
}
}
gdjs.level2Code.localVariables.length = 0;
}
gdjs.level2Code.idToCallbackMap.set(11489628, gdjs.level2Code.asyncCallback11489628);
gdjs.level2Code.eventsList1 = function(runtimeScene) {

{


{
{
const asyncObjectsList = new gdjs.LongLivedObjectsList();
asyncObjectsList.backupLocalVariablesContainers(gdjs.level2Code.localVariables);
for (const obj of gdjs.level2Code.GDPlayerObjects1) asyncObjectsList.addObject("Player", obj);
runtimeScene.getAsyncTasksManager().addTask(gdjs.evtTools.runtimeScene.wait(1), (runtimeScene) => (gdjs.level2Code.asyncCallback11489628(runtimeScene, asyncObjectsList)), 11489628, asyncObjectsList);
}
}

}


};gdjs.level2Code.mapOfGDgdjs_9546level2Code_9546GDNewSprite5Objects1Objects = Hashtable.newFrom({"NewSprite5": gdjs.level2Code.GDNewSprite5Objects1});
gdjs.level2Code.mapOfGDgdjs_9546level2Code_9546GDPlayerObjects1Objects = Hashtable.newFrom({"Player": gdjs.level2Code.GDPlayerObjects1});
gdjs.level2Code.asyncCallback11492316 = function (runtimeScene, asyncObjectsList) {
asyncObjectsList.restoreLocalVariablesContainers(gdjs.level2Code.localVariables);
gdjs.copyArray(asyncObjectsList.getObjects("Player"), gdjs.level2Code.GDPlayerObjects2);

{for(var i = 0, len = gdjs.level2Code.GDPlayerObjects2.length ;i < len;++i) {
    gdjs.level2Code.GDPlayerObjects2[i].setPosition(190,424);
}
}
gdjs.level2Code.localVariables.length = 0;
}
gdjs.level2Code.idToCallbackMap.set(11492316, gdjs.level2Code.asyncCallback11492316);
gdjs.level2Code.eventsList2 = function(runtimeScene) {

{


{
{
const asyncObjectsList = new gdjs.LongLivedObjectsList();
asyncObjectsList.backupLocalVariablesContainers(gdjs.level2Code.localVariables);
for (const obj of gdjs.level2Code.GDPlayerObjects1) asyncObjectsList.addObject("Player", obj);
runtimeScene.getAsyncTasksManager().addTask(gdjs.evtTools.runtimeScene.wait(1), (runtimeScene) => (gdjs.level2Code.asyncCallback11492316(runtimeScene, asyncObjectsList)), 11492316, asyncObjectsList);
}
}

}


};gdjs.level2Code.mapOfGDgdjs_9546level2Code_9546GDNewSprite5Objects1Objects = Hashtable.newFrom({"NewSprite5": gdjs.level2Code.GDNewSprite5Objects1});
gdjs.level2Code.mapOfGDgdjs_9546level2Code_9546GDPlayerObjects1Objects = Hashtable.newFrom({"Player": gdjs.level2Code.GDPlayerObjects1});
gdjs.level2Code.mapOfGDgdjs_9546level2Code_9546GDPlayerObjects1Objects = Hashtable.newFrom({"Player": gdjs.level2Code.GDPlayerObjects1});
gdjs.level2Code.mapOfGDgdjs_9546level2Code_9546GDNewSprite7Objects1Objects = Hashtable.newFrom({"NewSprite7": gdjs.level2Code.GDNewSprite7Objects1});
gdjs.level2Code.mapOfGDgdjs_9546level2Code_9546GDPlayerObjects1Objects = Hashtable.newFrom({"Player": gdjs.level2Code.GDPlayerObjects1});
gdjs.level2Code.mapOfGDgdjs_9546level2Code_9546GDCoinObjects1Objects = Hashtable.newFrom({"Coin": gdjs.level2Code.GDCoinObjects1});
gdjs.level2Code.mapOfGDgdjs_9546level2Code_9546GDNewSprite5Objects1Objects = Hashtable.newFrom({"NewSprite5": gdjs.level2Code.GDNewSprite5Objects1});
gdjs.level2Code.mapOfGDgdjs_9546level2Code_9546GD_9595951041_9595951083_9595951086_9595951082Objects1Objects = Hashtable.newFrom({"Блок": gdjs.level2Code.GD_951041_951083_951086_951082Objects1});
gdjs.level2Code.eventsList3 = function(runtimeScene) {

{

gdjs.copyArray(runtimeScene.getObjects("Player"), gdjs.level2Code.GDPlayerObjects1);

let isConditionTrue_0 = false;
isConditionTrue_0 = false;
for (var i = 0, k = 0, l = gdjs.level2Code.GDPlayerObjects1.length;i<l;++i) {
    if ( gdjs.level2Code.GDPlayerObjects1[i].getBehavior("PlatformerObject").isMovingEvenALittle() ) {
        isConditionTrue_0 = true;
        gdjs.level2Code.GDPlayerObjects1[k] = gdjs.level2Code.GDPlayerObjects1[i];
        ++k;
    }
}
gdjs.level2Code.GDPlayerObjects1.length = k;
if (isConditionTrue_0) {
/* Reuse gdjs.level2Code.GDPlayerObjects1 */
{for(var i = 0, len = gdjs.level2Code.GDPlayerObjects1.length ;i < len;++i) {
    gdjs.level2Code.GDPlayerObjects1[i].getBehavior("Animation").setAnimationIndex(1);
}
}

{ //Subevents
gdjs.level2Code.eventsList0(runtimeScene);} //End of subevents
}

}


{

gdjs.copyArray(runtimeScene.getObjects("Player"), gdjs.level2Code.GDPlayerObjects1);

let isConditionTrue_0 = false;
isConditionTrue_0 = false;
for (var i = 0, k = 0, l = gdjs.level2Code.GDPlayerObjects1.length;i<l;++i) {
    if ( !(gdjs.level2Code.GDPlayerObjects1[i].getBehavior("PlatformerObject").isMovingEvenALittle()) ) {
        isConditionTrue_0 = true;
        gdjs.level2Code.GDPlayerObjects1[k] = gdjs.level2Code.GDPlayerObjects1[i];
        ++k;
    }
}
gdjs.level2Code.GDPlayerObjects1.length = k;
if (isConditionTrue_0) {
/* Reuse gdjs.level2Code.GDPlayerObjects1 */
{for(var i = 0, len = gdjs.level2Code.GDPlayerObjects1.length ;i < len;++i) {
    gdjs.level2Code.GDPlayerObjects1[i].getBehavior("Animation").setAnimationIndex(0);
}
}
}

}


{


let isConditionTrue_0 = false;
isConditionTrue_0 = false;
isConditionTrue_0 = gdjs.evtTools.input.wasKeyJustPressed(runtimeScene, "Left");
if (isConditionTrue_0) {
gdjs.copyArray(runtimeScene.getObjects("Player"), gdjs.level2Code.GDPlayerObjects1);
{for(var i = 0, len = gdjs.level2Code.GDPlayerObjects1.length ;i < len;++i) {
    gdjs.level2Code.GDPlayerObjects1[i].getBehavior("Flippable").flipX(false);
}
}
}

}


{


let isConditionTrue_0 = false;
isConditionTrue_0 = false;
isConditionTrue_0 = gdjs.evtTools.input.wasKeyJustPressed(runtimeScene, "Right");
if (isConditionTrue_0) {
gdjs.copyArray(runtimeScene.getObjects("Player"), gdjs.level2Code.GDPlayerObjects1);
{for(var i = 0, len = gdjs.level2Code.GDPlayerObjects1.length ;i < len;++i) {
    gdjs.level2Code.GDPlayerObjects1[i].getBehavior("Flippable").flipX(true);
}
}
}

}


{


let isConditionTrue_0 = false;
{
gdjs.copyArray(runtimeScene.getObjects("Player"), gdjs.level2Code.GDPlayerObjects1);
{gdjs.evtTools.camera.centerCamera(runtimeScene, (gdjs.level2Code.GDPlayerObjects1.length !== 0 ? gdjs.level2Code.GDPlayerObjects1[0] : null), true, "", 0);
}
{gdjs.evtTools.camera.clampCamera(runtimeScene, 0, 0, 1000000, 700, "", 0);
}
}

}


{

gdjs.copyArray(runtimeScene.getObjects("NewSprite4"), gdjs.level2Code.GDNewSprite4Objects1);
gdjs.copyArray(runtimeScene.getObjects("Player"), gdjs.level2Code.GDPlayerObjects1);

let isConditionTrue_0 = false;
isConditionTrue_0 = false;
isConditionTrue_0 = gdjs.evtTools.object.hitBoxesCollisionTest(gdjs.level2Code.mapOfGDgdjs_9546level2Code_9546GDPlayerObjects1Objects, gdjs.level2Code.mapOfGDgdjs_9546level2Code_9546GDNewSprite4Objects1Objects, false, runtimeScene, false);
if (isConditionTrue_0) {
isConditionTrue_0 = false;
for (var i = 0, k = 0, l = gdjs.level2Code.GDPlayerObjects1.length;i<l;++i) {
    if ( !(gdjs.level2Code.GDPlayerObjects1[i].getBehavior("Health").IsDamageCooldownActive(null)) ) {
        isConditionTrue_0 = true;
        gdjs.level2Code.GDPlayerObjects1[k] = gdjs.level2Code.GDPlayerObjects1[i];
        ++k;
    }
}
gdjs.level2Code.GDPlayerObjects1.length = k;
}
if (isConditionTrue_0) {
/* Reuse gdjs.level2Code.GDPlayerObjects1 */
{for(var i = 0, len = gdjs.level2Code.GDPlayerObjects1.length ;i < len;++i) {
    gdjs.level2Code.GDPlayerObjects1[i].getBehavior("Health").Hit(10, false, false, null);
}
}
{for(var i = 0, len = gdjs.level2Code.GDPlayerObjects1.length ;i < len;++i) {
    gdjs.level2Code.GDPlayerObjects1[i].getBehavior("Health").TriggerDamageCooldown(null);
}
}

{ //Subevents
gdjs.level2Code.eventsList1(runtimeScene);} //End of subevents
}

}


{

gdjs.copyArray(runtimeScene.getObjects("Player"), gdjs.level2Code.GDPlayerObjects1);

let isConditionTrue_0 = false;
isConditionTrue_0 = false;
for (var i = 0, k = 0, l = gdjs.level2Code.GDPlayerObjects1.length;i<l;++i) {
    if ( gdjs.level2Code.GDPlayerObjects1[i].getY() >= 718 ) {
        isConditionTrue_0 = true;
        gdjs.level2Code.GDPlayerObjects1[k] = gdjs.level2Code.GDPlayerObjects1[i];
        ++k;
    }
}
gdjs.level2Code.GDPlayerObjects1.length = k;
if (isConditionTrue_0) {
/* Reuse gdjs.level2Code.GDPlayerObjects1 */
{for(var i = 0, len = gdjs.level2Code.GDPlayerObjects1.length ;i < len;++i) {
    gdjs.level2Code.GDPlayerObjects1[i].setPosition(190,424);
}
}
}

}


{

gdjs.copyArray(runtimeScene.getObjects("NewSprite5"), gdjs.level2Code.GDNewSprite5Objects1);
gdjs.copyArray(runtimeScene.getObjects("Player"), gdjs.level2Code.GDPlayerObjects1);

let isConditionTrue_0 = false;
isConditionTrue_0 = false;
isConditionTrue_0 = gdjs.evtTools.object.hitBoxesCollisionTest(gdjs.level2Code.mapOfGDgdjs_9546level2Code_9546GDNewSprite5Objects1Objects, gdjs.level2Code.mapOfGDgdjs_9546level2Code_9546GDPlayerObjects1Objects, false, runtimeScene, false);
if (isConditionTrue_0) {
isConditionTrue_0 = false;
for (var i = 0, k = 0, l = gdjs.level2Code.GDPlayerObjects1.length;i<l;++i) {
    if ( gdjs.level2Code.GDPlayerObjects1[i].getBehavior("PlatformerObject").isOnFloor() ) {
        isConditionTrue_0 = true;
        gdjs.level2Code.GDPlayerObjects1[k] = gdjs.level2Code.GDPlayerObjects1[i];
        ++k;
    }
}
gdjs.level2Code.GDPlayerObjects1.length = k;
}
if (isConditionTrue_0) {
/* Reuse gdjs.level2Code.GDPlayerObjects1 */
{for(var i = 0, len = gdjs.level2Code.GDPlayerObjects1.length ;i < len;++i) {
    gdjs.level2Code.GDPlayerObjects1[i].getBehavior("Health").Hit(100, false, false, null);
}
}
{for(var i = 0, len = gdjs.level2Code.GDPlayerObjects1.length ;i < len;++i) {
    gdjs.level2Code.GDPlayerObjects1[i].getBehavior("Health").TriggerDamageCooldown(null);
}
}

{ //Subevents
gdjs.level2Code.eventsList2(runtimeScene);} //End of subevents
}

}


{

gdjs.copyArray(runtimeScene.getObjects("NewSprite5"), gdjs.level2Code.GDNewSprite5Objects1);
gdjs.copyArray(runtimeScene.getObjects("Player"), gdjs.level2Code.GDPlayerObjects1);

let isConditionTrue_0 = false;
isConditionTrue_0 = false;
isConditionTrue_0 = gdjs.evtTools.object.hitBoxesCollisionTest(gdjs.level2Code.mapOfGDgdjs_9546level2Code_9546GDNewSprite5Objects1Objects, gdjs.level2Code.mapOfGDgdjs_9546level2Code_9546GDPlayerObjects1Objects, false, runtimeScene, false);
if (isConditionTrue_0) {
isConditionTrue_0 = false;
for (var i = 0, k = 0, l = gdjs.level2Code.GDPlayerObjects1.length;i<l;++i) {
    if ( gdjs.level2Code.GDPlayerObjects1[i].getBehavior("PlatformerObject").isFalling() ) {
        isConditionTrue_0 = true;
        gdjs.level2Code.GDPlayerObjects1[k] = gdjs.level2Code.GDPlayerObjects1[i];
        ++k;
    }
}
gdjs.level2Code.GDPlayerObjects1.length = k;
}
if (isConditionTrue_0) {
/* Reuse gdjs.level2Code.GDNewSprite5Objects1 */
/* Reuse gdjs.level2Code.GDPlayerObjects1 */
{for(var i = 0, len = gdjs.level2Code.GDNewSprite5Objects1.length ;i < len;++i) {
    gdjs.level2Code.GDNewSprite5Objects1[i].deleteFromScene(runtimeScene);
}
}
{for(var i = 0, len = gdjs.level2Code.GDPlayerObjects1.length ;i < len;++i) {
    gdjs.level2Code.GDPlayerObjects1[i].getBehavior("PlatformerObject").setCanJump();
}
}
}

}


{

gdjs.copyArray(runtimeScene.getObjects("NewSprite7"), gdjs.level2Code.GDNewSprite7Objects1);
gdjs.copyArray(runtimeScene.getObjects("Player"), gdjs.level2Code.GDPlayerObjects1);

let isConditionTrue_0 = false;
isConditionTrue_0 = false;
isConditionTrue_0 = gdjs.evtTools.object.hitBoxesCollisionTest(gdjs.level2Code.mapOfGDgdjs_9546level2Code_9546GDPlayerObjects1Objects, gdjs.level2Code.mapOfGDgdjs_9546level2Code_9546GDNewSprite7Objects1Objects, false, runtimeScene, false);
if (isConditionTrue_0) {
isConditionTrue_0 = false;
{isConditionTrue_0 = (runtimeScene.getGame().getVariables().getFromIndex(0).getAsNumber() >= 6);
}
}
if (isConditionTrue_0) {
/* Reuse gdjs.level2Code.GDNewSprite7Objects1 */
/* Reuse gdjs.level2Code.GDPlayerObjects1 */
{for(var i = 0, len = gdjs.level2Code.GDNewSprite7Objects1.length ;i < len;++i) {
    gdjs.level2Code.GDNewSprite7Objects1[i].deleteFromScene(runtimeScene);
}
}
{for(var i = 0, len = gdjs.level2Code.GDPlayerObjects1.length ;i < len;++i) {
    gdjs.level2Code.GDPlayerObjects1[i].getBehavior("PlatformerObject").ignoreDefaultControls(true);
}
}
{gdjs.evtTools.runtimeScene.pushScene(runtimeScene, "3");
}
}

}


{

gdjs.copyArray(runtimeScene.getObjects("Coin"), gdjs.level2Code.GDCoinObjects1);
gdjs.copyArray(runtimeScene.getObjects("Player"), gdjs.level2Code.GDPlayerObjects1);

let isConditionTrue_0 = false;
isConditionTrue_0 = false;
isConditionTrue_0 = gdjs.evtTools.object.hitBoxesCollisionTest(gdjs.level2Code.mapOfGDgdjs_9546level2Code_9546GDPlayerObjects1Objects, gdjs.level2Code.mapOfGDgdjs_9546level2Code_9546GDCoinObjects1Objects, false, runtimeScene, false);
if (isConditionTrue_0) {
isConditionTrue_0 = false;
{isConditionTrue_0 = runtimeScene.getOnceTriggers().triggerOnce(11495180);
}
}
if (isConditionTrue_0) {
/* Reuse gdjs.level2Code.GDCoinObjects1 */
gdjs.copyArray(runtimeScene.getObjects("CoinText"), gdjs.level2Code.GDCoinTextObjects1);
{for(var i = 0, len = gdjs.level2Code.GDCoinObjects1.length ;i < len;++i) {
    gdjs.level2Code.GDCoinObjects1[i].deleteFromScene(runtimeScene);
}
}
{runtimeScene.getGame().getVariables().getFromIndex(0).add(1);
}
{for(var i = 0, len = gdjs.level2Code.GDCoinTextObjects1.length ;i < len;++i) {
    gdjs.level2Code.GDCoinTextObjects1[i].getBehavior("Text").setText(gdjs.evtTools.common.toString(runtimeScene.getGame().getVariables().getFromIndex(0).getAsNumber()));
}
}
{gdjs.evtTools.sound.playSound(runtimeScene, "Audio/impactMetal_light_003.ogg", false, 100, 1);
}
}

}


{

gdjs.copyArray(runtimeScene.getObjects("NewSprite5"), gdjs.level2Code.GDNewSprite5Objects1);
gdjs.copyArray(runtimeScene.getObjects("Блок"), gdjs.level2Code.GD_951041_951083_951086_951082Objects1);

let isConditionTrue_0 = false;
isConditionTrue_0 = false;
isConditionTrue_0 = gdjs.evtTools.object.hitBoxesCollisionTest(gdjs.level2Code.mapOfGDgdjs_9546level2Code_9546GDNewSprite5Objects1Objects, gdjs.level2Code.mapOfGDgdjs_9546level2Code_9546GD_9595951041_9595951083_9595951086_9595951082Objects1Objects, false, runtimeScene, false);
if (isConditionTrue_0) {
/* Reuse gdjs.level2Code.GDNewSprite5Objects1 */
{for(var i = 0, len = gdjs.level2Code.GDNewSprite5Objects1.length ;i < len;++i) {
    gdjs.level2Code.GDNewSprite5Objects1[i].getBehavior("Flippable").flipX(false);
}
}
}

}


{

gdjs.copyArray(runtimeScene.getObjects("Player"), gdjs.level2Code.GDPlayerObjects1);

let isConditionTrue_0 = false;
isConditionTrue_0 = false;
for (var i = 0, k = 0, l = gdjs.level2Code.GDPlayerObjects1.length;i<l;++i) {
    if ( gdjs.level2Code.GDPlayerObjects1[i].getBehavior("PlatformerObject").isOnFloor() ) {
        isConditionTrue_0 = true;
        gdjs.level2Code.GDPlayerObjects1[k] = gdjs.level2Code.GDPlayerObjects1[i];
        ++k;
    }
}
gdjs.level2Code.GDPlayerObjects1.length = k;
if (isConditionTrue_0) {
isConditionTrue_0 = false;
{isConditionTrue_0 = runtimeScene.getOnceTriggers().triggerOnce(11497876);
}
}
if (isConditionTrue_0) {
{gdjs.evtTools.sound.playSound(runtimeScene, "Audio/footstep_carpet_001.ogg", false, 100, 1);
}
}

}


{

gdjs.copyArray(runtimeScene.getObjects("Player"), gdjs.level2Code.GDPlayerObjects1);

let isConditionTrue_0 = false;
isConditionTrue_0 = false;
for (var i = 0, k = 0, l = gdjs.level2Code.GDPlayerObjects1.length;i<l;++i) {
    if ( gdjs.level2Code.GDPlayerObjects1[i].getBehavior("PlatformerObject").isMovingEvenALittle() ) {
        isConditionTrue_0 = true;
        gdjs.level2Code.GDPlayerObjects1[k] = gdjs.level2Code.GDPlayerObjects1[i];
        ++k;
    }
}
gdjs.level2Code.GDPlayerObjects1.length = k;
if (isConditionTrue_0) {
isConditionTrue_0 = false;
for (var i = 0, k = 0, l = gdjs.level2Code.GDPlayerObjects1.length;i<l;++i) {
    if ( gdjs.level2Code.GDPlayerObjects1[i].getBehavior("Animation").getAnimationName() == "Walk" ) {
        isConditionTrue_0 = true;
        gdjs.level2Code.GDPlayerObjects1[k] = gdjs.level2Code.GDPlayerObjects1[i];
        ++k;
    }
}
gdjs.level2Code.GDPlayerObjects1.length = k;
if (isConditionTrue_0) {
isConditionTrue_0 = false;
{isConditionTrue_0 = runtimeScene.getOnceTriggers().triggerOnce(11499132);
}
}
}
if (isConditionTrue_0) {
{gdjs.evtTools.sound.playSound(runtimeScene, "Audio/impactWood_heavy_002.ogg", false, 100, 1);
}
}

}


};

gdjs.level2Code.func = function(runtimeScene) {
runtimeScene.getOnceTriggers().startNewFrame();

gdjs.level2Code.GDNewSprite2Objects1.length = 0;
gdjs.level2Code.GDNewSprite2Objects2.length = 0;
gdjs.level2Code.GDNewSprite3Objects1.length = 0;
gdjs.level2Code.GDNewSprite3Objects2.length = 0;
gdjs.level2Code.GDNewSprite4Objects1.length = 0;
gdjs.level2Code.GDNewSprite4Objects2.length = 0;
gdjs.level2Code.GDNewSpriteObjects1.length = 0;
gdjs.level2Code.GDNewSpriteObjects2.length = 0;
gdjs.level2Code.GDNewSprite5Objects1.length = 0;
gdjs.level2Code.GDNewSprite5Objects2.length = 0;
gdjs.level2Code.GDNewSprite6Objects1.length = 0;
gdjs.level2Code.GDNewSprite6Objects2.length = 0;
gdjs.level2Code.GDNewSprite7Objects1.length = 0;
gdjs.level2Code.GDNewSprite7Objects2.length = 0;
gdjs.level2Code.GD_951041_951083_951086_951082Objects1.length = 0;
gdjs.level2Code.GD_951041_951083_951086_951082Objects2.length = 0;
gdjs.level2Code.GDPlayerObjects1.length = 0;
gdjs.level2Code.GDPlayerObjects2.length = 0;
gdjs.level2Code.GDCoinObjects1.length = 0;
gdjs.level2Code.GDCoinObjects2.length = 0;
gdjs.level2Code.GDCoinTextObjects1.length = 0;
gdjs.level2Code.GDCoinTextObjects2.length = 0;
gdjs.level2Code.GDNewSprite2Objects1.length = 0;
gdjs.level2Code.GDNewSprite2Objects2.length = 0;

gdjs.level2Code.eventsList3(runtimeScene);
gdjs.level2Code.GDNewSprite2Objects1.length = 0;
gdjs.level2Code.GDNewSprite2Objects2.length = 0;
gdjs.level2Code.GDNewSprite3Objects1.length = 0;
gdjs.level2Code.GDNewSprite3Objects2.length = 0;
gdjs.level2Code.GDNewSprite4Objects1.length = 0;
gdjs.level2Code.GDNewSprite4Objects2.length = 0;
gdjs.level2Code.GDNewSpriteObjects1.length = 0;
gdjs.level2Code.GDNewSpriteObjects2.length = 0;
gdjs.level2Code.GDNewSprite5Objects1.length = 0;
gdjs.level2Code.GDNewSprite5Objects2.length = 0;
gdjs.level2Code.GDNewSprite6Objects1.length = 0;
gdjs.level2Code.GDNewSprite6Objects2.length = 0;
gdjs.level2Code.GDNewSprite7Objects1.length = 0;
gdjs.level2Code.GDNewSprite7Objects2.length = 0;
gdjs.level2Code.GD_951041_951083_951086_951082Objects1.length = 0;
gdjs.level2Code.GD_951041_951083_951086_951082Objects2.length = 0;
gdjs.level2Code.GDPlayerObjects1.length = 0;
gdjs.level2Code.GDPlayerObjects2.length = 0;
gdjs.level2Code.GDCoinObjects1.length = 0;
gdjs.level2Code.GDCoinObjects2.length = 0;
gdjs.level2Code.GDCoinTextObjects1.length = 0;
gdjs.level2Code.GDCoinTextObjects2.length = 0;
gdjs.level2Code.GDNewSprite2Objects1.length = 0;
gdjs.level2Code.GDNewSprite2Objects2.length = 0;


return;

}

gdjs['level2Code'] = gdjs.level2Code;
