# Recuperação de Frameworks Front-End

**Tema:** A escolha do framework front-end — produtividade vs. complexidade no mercado atual  
**Aluno:** Guilherme Custódio Rocha  
**Turma:** 8.218 TEC-SLLKO-DWM-EAD-1

## Objetivo

Comparar React, Angular, Vue e Svelte considerando a produtividade da equipe, a complexidade do projeto e a experiência de quem usa a interface. A página reúne tabela comparativa, escolhas justificadas por cenário, conclusão e fontes.

## Como abrir

Extraia o ZIP e abra **ABRIR_TRABALHO.html** no Chrome, Edge ou Firefox. Essa versão reúne o conteúdo, o CSS, o JavaScript, as imagens e os vídeos em um único arquivo e pode ser aberta sozinha, inclusive offline. Os links das fontes abrem sites externos.

Para estudar o código em arquivos separados, abra **index.html** na pasta extraída, mantendo ao lado o CSS, o JS e a pasta **media**.

## Estrutura e funcionamento

| Arquivo | Responsabilidade |
| --- | --- |
| index.html | Identificação, pesquisa, tabela, galeria, vídeos, cenários, conclusão e referências. |
| styles.css | Fundo branco, grades responsivas, leitura em telas menores, efeitos de hover em cartões e fotos, animações de texto e transições de imagens. |
| script.js | Carrossel manual, alternância entre cenários, progresso de leitura, revelação de elementos e reprodução dos vídeos ao entrarem na tela. |
| media/ | Fotografias, dois vídeos MP4 sem áudio e suas imagens de capa. |
| ABRIR_TRABALHO.html | Cópia autônoma da página para visualização direta. |

O carrossel avança e volta com botões que também funcionam pelo teclado. O IntersectionObserver aciona as animações durante a rolagem. Cada vídeo tenta iniciar uma vez quando pelo menos 55% dele entra na tela e pausa ao sair completamente da área visível. Os controles do navegador permitem reproduzir manualmente. A preferência por movimento reduzido desativa as animações de entrada e a reprodução automática. A tabela pode ser deslizada horizontalmente em telas estreitas.

As fontes e os créditos das fotografias estão na última seção da página. A pesquisa compara as tecnologias de forma qualitativa e usa a Stack Overflow Developer Survey como contexto de adoção.
