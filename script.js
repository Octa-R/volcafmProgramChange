autowatch = 1;
var currentFile = "";
var patchNames = [];//nombres de los 32 patches
var patches = [];//los 32 bloques de datos (128 bytes cada uno).
var currentPatch = -1;
outlets = 2;
/*
patches[0] = {
    name: "BRASS 1",
    data: [128 bytes]
};
*/

function sendPatch(patchNumber){

}

function getPatchName(patch) {
    var name = "";
    for(var i = 118; i < 128; i++) {
        name += String.fromCharCode(patch[i]);
    }
    return name.trim();
}

function parseDX7(data) {
    if(data[0] != 240 && data[1] != 67) {
        post("no es un cartucho dx7")
        return
    }
    var voices = data.slice(6,4102);
    patchNames = [];
    for(var i = 0; i < 32; i++) {
        var patch = voices.slice(i * 128, (i + 1) * 128);
        var name = getPatchName(patch);
        patchNames.push(name);
        // manda los nombres para max 4 live
        outlet(0, name);
        post(i + ": " + name + "\n");
    }
}

function readFile(path) {
    currentFile = path;
    var f = new File();
    f.filename = currentFile;
    f.open();
    if (!f.isopen) {
        post("Error abriendo archivo\n");
        return;
    }
    var data = f.readbytes(4104);
    f.close();
    parseDX7(data)
}
//aca abajo van los event lsiteners
//esta funcion se activa cuando antes del argumento esta el comando "load"
function load(path) {
    post("LOAD OK: " + path + "\n");
    readFile(path)
}

function anything() {
	//el nombre del archivo directamente se captura con esta variable
    currentFile = messagename;
    post("Archivo cargado: " + currentFile + "\n");
}

function msg_int(v) {
    if (v < 0 || v > 31)
        return;

    currentPatch = v;
    
    if(patchNames.length == 0) {
        post("no hay banco cargado\n")
        return
    }

    post("Program Change: " + v + "\n");
    post("Patch: " + patchNames[v] + "\n");

    // Outlet 1 -> seleccionar el umenu
    outlet(1, v + 1);

    // Actualizar la UI
    outlet(0, "set", (v + 1) + " - " + patchNames[v]);

    // Más adelante:
    // sendPatch(v);
}