//cotaçao de moeda do dia
const USD = 4.87;
const EUR = 5.32;
const GBP = 6.08;

//Obtendo os elementos do formulario.
const amount = document.querySelector('#amount');
const currency = document.querySelector('#currency');
const form = document.querySelector('form');
const footer = document.querySelector('main footer');
const description = document.querySelector('#description');
const result = document.querySelector('#result');

//Manipulando o input amount para receber somente numeros
amount.addEventListener("input", () => {
    const regex = /\D+/g;
    amount.value = amount.value.replace(regex, '');
});

//Capturando o evento de submit (enviar) no formulario.
form.onsubmit = (event) => {
    event.preventDefault();

    switch(currency.value) {
        case "USD":
            convertCurrency(amount.value, USD, "$USD");
            break
        case "EUR":
            convertCurrency(amount.value, EUR, 'EUR');
            break
        case "GBP":
            convertCurrency(amount.value, GBP, 'Libra');
            break
    }
};


//Funçao para converter a moeda
function convertCurrency(amount, price, symbol) {
    try{
        // Exibindo a cotação da moeda selecionada.
        description.textContent = `${symbol} 1 = ${formatCurrencyBRL(price)}`;
        
        let total = amount * price
        total = formatCurrencyBRL(total).replace('R$', '');

        result.textContent = `${total} Reais`
        footer.classList.add('show-result');

    }catch(error) {
        footer.classList.remove('show-result');
        
        console.log(error)
        alert('Não foi possivel converter, tente novamente mais tarde!')
    }
}

// Formata a moeda em real brasileiro
function formatCurrencyBRL(value) {
    return Number(value).toLocaleString('pt-br', {
        style: "currency",
        currency: 'BRL',
    })
}



