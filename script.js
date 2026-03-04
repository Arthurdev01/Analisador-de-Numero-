let valores = [] // criando meu array 

function adicionar(){
    let numero = Number(document.getElementById('numero').value) // criando a variavel numero
    let resultado = document.getElementById('resultado') //  criando a variavel resultado 
    if(numero > 100 || numero < 1){ //fazendo a verificaçao do numero digitado na variavel numero
        window.alert(`o numero ${numero} que vc digitou nao atende aos requisitos`) // case seja nao utilizar esse alerta
    }else if(valores.includes(numero)){ //  aqui estou verificando se o numero ja existe no meu array
        window.alert(`o numero ${numero} que vc digitou ja esxiste`) // aviso que ja existe no array 
    }else{
        valores.push(numero); //adicionando o valor ao array se estiver tudo certo
        resultado.innerHTML += `<option> o numero ${numero} foi adicionado</option>` // exibindo o resultado na tela 
        resultado.appendChild // adicionando ele ao select
        document.querySelectorAll('[id^="resultado"]:not(#resultado)').forEach(el => el.innerHTML = '') // aqui estou selecioando todo os elementos de id resultado, coloco verificaçao de nao ser o resultado e depois para cada conterudo encontrado limpar o conteudo
    }
    
    document.getElementById('numero').value = ""
    document.getElementById('numero').focus()

}    
function finalizar(){
    if(valores.length == 0){
        window.alert('Adicione valores antes de finalizar') // aqui estou vferificando se o array esta vazio, caso esteja eu peço um alerta 
        return // aqui estou dizendo para o programa parar caso o array esteja vazio, ou seja, se nao tiver nenhum numero adicionado
    }
    let resultadoValores = document.getElementById('resultadoValores')// trazendo o id da div e craindo uma variavel 
    let resultadoMaior = document.getElementById('resultadoMaior') //trazendo o id da div e craindo uma variavel 
    let resultadoMenor = document.getElementById('resultadoMenor') //trazendo o id da div e craindo uma variavel 
    let resultadoSoma = document.getElementById('resultadoSoma') //trazendo o id da div e craindo uma variavel 
    let resultadoMedia = document.getElementById('resultadoMedia') //trazendo o id da div e craindo uma variavel 
    resultadoValores.innerHTML = `Ao todo, temos ${valores.length} numeros cadastrados` // aqui estou mostrando na tela o que eu quero que apareceça 
    let maior = Math.max(...valores) // Math.max retornando o numero maior, utilizando o ... estou fazendo com que pare de ser array e vire numeros espalhados
    resultadoMaior.innerHTML = `O Maior valor informado foi ${maior}` // aqui estou mostrando na tela o que eu quero que apareceça 
    let menor = Math.min(...valores)
    resultadoMenor.innerHTML = `O Menor valor informado foi ${menor}`
    let soma = 0
    for (let valor of valores) //  mlehor for para se usar em array, posi aqui trbalaho com os valores e nao com as posiçoes igula no for in
        soma += valor // aqui eh a mesma coisa de soma =  soma + valor
    resultadoSoma.innerHTML = `Somando todos os valores, temos ${soma}` //aqui estou mostrando na tela o que eu quero que apareceça 
    let media = soma / valores.length // aqui estou pegando a soma dos valores e dividindo os numeros pela quantidade 
    resultadoMedia.innerHTML = `A media dos valores digitados é ${media}`
}


