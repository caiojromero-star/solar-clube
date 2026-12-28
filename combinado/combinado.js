// Combinado das aulas do Solar Clube: texto único, usado no cadastro e na página /combinado/.
// Ao mudar uma regra, mude também VERSAO: ela fica gravada em cada cadastro (campo versao_regulamento).
var COMBINADO = {
  VERSAO: 'Combinado das Aulas 2027-01 v2',
  itens: [
    ['Pagamento', 'A mensalidade é sempre adiantada e paga direto ao seu professor. O primeiro mês é pago na sua entrada; os seguintes vencem todo dia 5, com carência até o dia 10. Se você entrar com o mês em andamento, paga na entrada só as aulas que restam, em valor proporcional. Passada a carência sem pagamento, a matrícula e o acesso podem ser suspensos até a regularização.'],
    ['Valores', 'Beach tennis: R$ 225 (1x por semana) ou R$ 440 (2x). Tênis de campo: R$ 435 (1x) ou R$ 870 (2x). Quem já era aluno em dezembro de 2026 paga o valor anterior em janeiro, e o novo valor a partir do vencimento de 5 de fevereiro de 2027. Funcional: valor combinado com o professor.'],
    ['Reajuste anual', 'Os valores são reajustados uma vez por ano, em janeiro, pela inflação (IPCA acumulado em 12 meses), com aviso de 30 dias.'],
    ['Aulas no mês', 'O plano de 1x por semana tem 4 aulas por mês. O de 2x tem 8. Aulas que caem em feriado entram nessa conta. O valor é o mesmo em todos os meses.'],
    ['5ª aula', 'Quando o mês tem uma semana a mais, a aula extra entra como saldo a seu favor. Esse saldo fica guardado, não vence e é usado primeiro quando houver aula a repor. Ele não é convertido em dinheiro.'],
    ['Chuva', 'Se a quadra não tiver condição de jogo, a aula é compensada com o seu saldo de 5ª aula. Se não houver saldo, você tem direito à reposição.'],
    ['Falta', 'A falta do aluno não dá direito à reposição. Se o professor der a aula, mesmo que para três, dois ou um aluno, ela é considerada válida para toda a turma. Se nenhum aluno aparecer e não houver aviso, a aula também conta como dada. Se for faltar, avise o professor com pelo menos 24 horas de antecedência.'],
    ['Falta do professor e recesso', 'Se o professor não puder dar a aula, ou se ela cair no recesso do Solar, a aula é reposta.'],
    ['Feriado', 'A aula que cair em feriado é considerada dada, sem reposição.'],
    ['Cancelamento da turma', 'Para cancelar a aula da turma, é preciso a concordância do professor e dos alunos. Nesse caso, a aula é reposta.'],
    ['Reposição', 'Deve ser feita em até 15 dias, contados da data da aula cancelada, em qualquer turma com vaga, mesmo com outro professor. Depois desse prazo, o direito à reposição termina. Esse prazo não vale para o saldo de 5ª aula.'],
    ['Lesão ou atestado', 'O plano é mensal, e você pode sair e voltar quando quiser. Para manter a vaga na turma, o pagamento precisa estar em dia.'],
    ['Saída', 'Se for parar, avise até o dia do próximo vencimento. Avisando nesse prazo, você não paga o mês seguinte.']
  ],
  mostrar: function (alvo) {
    this.itens.forEach(function (i) {
      var d = document.createElement('div'), t = document.createElement('b'), p = document.createElement('p');
      d.className = 'combinado-item'; t.textContent = i[0]; p.textContent = i[1];
      d.appendChild(t); d.appendChild(p); alvo.appendChild(d);
    });
  }
};
