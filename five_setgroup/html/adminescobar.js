$(document).ready(function() {
    // Listener de eventos do LUA para abrir/fechar e popular o painel
    window.addEventListener('message', function(event) {
        //Reset html items
        $('#grupos').empty()
        $('#escolhas').empty()
        document.getElementById("playerId").value = ""

        var item = event.data;
        if (item.conce == true) {
            $('.container').css('display', 'block');
            $('.box').css('display', 'block');
            criarLista(item.data)
        } else if (item.conce == false) {
            $('.conteudo').html("");
            $('.container').css("display", "none");
            $('.box').css('display', 'none');
        }
    })

    // Função para criar as listas de cargos iniciais
    function criarLista(data) {
        document.getElementById("playerId").value = data[2].toString()

        data[1].forEach((item, key) => {
            // Removido o 'onClick' do HTML para usar o listener do jQuery
            let div = `<div class='grupo' id='${key}${item}' data-value='${item}'>${item}</div>`
            $('#grupos').append(div)
        })

        data[0].forEach((item, key) => {
            // Removido o 'onClick' do HTML para usar o listener do jQuery
            let div = `<div class='player' id='${key}${item}' data-value='${item}'>${item}</div>`
            $('#escolhas').append(div)
        })
    }

    // Listener de eventos para os cliques nos cargos
    $(document).on('click', '.grupo, .player', function() {
        if ($(this).hasClass('grupo')) {
            $(this).removeClass('grupo').addClass('player');
            $('#escolhas').append(this);
        } else {
            $(this).removeClass('player').addClass('grupo');
            $('#searchGrupos').val('').trigger('keyup');
            $('#grupos').append(this);
        }
    });

    // Função do botão Salvar com a sintaxe antiga do SweetAlert
$('.btn-info').click(function() {
    let valores = [];
    let grupos = $('.player');
    grupos.get().forEach(item => {
        valores.push($(item).data('value'));
    });

    let player = document.getElementById("playerId").value;

    Swal.fire({
        title: 'Atenção!',
        text: "Você realmente deseja alterar os grupos deste jogador?",
        type: 'warning', // Usando a sintaxe antiga compatível

        // O bloco 'customClass' e 'background' foi removido para evitar o erro.
        
        showCancelButton: true,
        confirmButtonText: 'SIM, ALTERAR',
        cancelButtonText: 'NÃO',
        confirmButtonColor: '#4B0082', // Adicionando uma cor roxa ao botão de confirmar
        
    }).then((result) => {
        if (result.value) {
            $('.container').css("display", "none");
            $.post('http://five_setgroup/aceitar', JSON.stringify({
                valores,
                player
            }));
        }
    });
});

    // Função do botão de fechar o painel
    $('.fa-sign-out-alt').click(function() {
        $('.container').css("display", "none");
        $.post('http://five_setgroup/close', JSON.stringify({}));
    })

    // Função da Barra de Pesquisa
    $("#searchGrupos").on("keyup", function() {
        var value = $(this).val().toLowerCase();
        $("#grupos .grupo").filter(function() {
            $(this).toggle($(this).text().toLowerCase().indexOf(value) > -1)
        });
    });
});