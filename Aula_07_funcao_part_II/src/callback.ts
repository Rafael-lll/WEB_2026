function imprimir(param: any): void {
    console.log( "A op efetuada resultou em: "+ param);
}

function imprimir2(param: any): void {
    console.log( "A op efetuada resultou em: "+ param);
}

function concatenar(st1: string, str2: string, callback: (param:string)=>void):void {
    var op = st1 + " " + str2;
    callback(op);
}

function somar(a: number, b: number, callback: (param:number)=>void): void {
    var op = a + b;
    callback(op);
}

concatenar("Olá", "Mundo!", imprimir);
somar(10, 20, imprimir);