# Passagem: Guessitup Arena (chat → Claude Code) — 14/12/2026

Leia este arquivo primeiro. Depois leia SKILL.md, references/bots.md, references/apostas.md e references/diario.md.

## O que é
- Skill Guessitup (branch main) + app Guessitup Arena (branch gh-pages): https://thiagontijo.github.io/guessitup/
- Fase de teste: 13/11/2026 a 13/01/2027. Em 14/01: veredito final da fase.
- 5 bots com dinheiro de mentira: Chico, Arnaldo, Herman, Contador, Empate. Regras em references/bots.md e em "Regras atuais" do diário.
- Dica real diária para o Thiago, com as regras duras do diário (folga 8; "mais pontos" 10, ou 12 em horário nobre da NFL; chance prometida no máximo 62%; preço máximo = chance − 8; conferência 1 h antes; nada ao vivo; nada de combo; $5 fixo; treinos de $2 com folga 3+).

## Regras de segurança (não negociáveis)
- Nunca apostar de verdade, nunca entrar em conta de aposta, nunca guardar senha nem chave de API de casa de aposta. A decisão é sempre do Thiago.
- A integração com o Kalshi foi bloqueada: não tentar de novo. Sem casas de aposta brasileiras.
- As apostas reais do Thiago ficam só no aparelho dele (localStorage).

## Como falar com o Thiago
- Toda mensagem: 1ª linha curta em inglês ASD-STE100, depois português.
- Linguagem simples. Dinheiro no formato do app ("aposta $20, recebe $38"), sem centavos, nunca a palavra "contrato".
- Atualização vai por mensagem + notificação no celular.
- Lembrar a skill que encaixa: "grill me", brainstorming, /i-have-adhd, ponytail.

## Rotina diária (10h30 ET)
O texto completo da rotina (passos 0, A, G, H, B, C, F, D, E) está em references/rotina-diaria.md.
- Ferramentas: tools/arena.py no gh-pages (pending, game, add, say, skip, validate, report).
- Dados: APIs da ESPN (scoreboard, summary, teams/{id}/schedule; datas em UTC).
- Conta de pontos (regra de 13/12):
  - ataque = 0,5 × média recente (7 jogos NBA / 6 NFL) + 0,5 × média da temporada
  - projeção = 0,6 × ataque + 0,4 × pontos sofridos pelo adversário na temporada
  - total do time no mercado = (total ∓ handicap) / 2
  - desvio padrão: NBA 12, NFL 9,5

## Estado em 14/12
- Apostas abertas: #138 Herman Hull (contra Spurs); #139 Empate Hull ou empate; #140 Empate Espanyol ou empate; #141 Contador Raptors mais de 107.5.
- Bancas: Empate $1.032, Contador $998, Herman $907, Chico $882, Arnaldo $799. "Você" (seguindo tudo com $100): −$1.995.
- Dicas reais (método novo): 8 indicadas, 4 certas, ~+$7. Treinos: 3 de 8.
- Prometido para começar: registrar toda projeção e comparar com o placar no dia seguinte (diário de contas); aplicar a conferência de 1 h antes também nos bots; comparar preços do Kalshi quando o Thiago mandar print.
- Ainda não sabemos se o Thiago apostou Bears 22/11, Hornets 02/12 ou os treinos.

## Agendamento
A rotina das 10h30 está agendada no chat (send_later, trigger trig_01RVNdJ5gEm5UansYp1cvTfT, 15/12 10h30 ET), e cada dia agenda o próximo.
Se o Claude Code passar a rodar a rotina, peça ao chat para parar de reagendar. Assim não rodam duas rotinas no mesmo dia.
