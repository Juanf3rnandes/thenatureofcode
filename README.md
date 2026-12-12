# The Nature of Code — ambiente de estudo

Ambiente pronto para fazer os exemplos e exercícios do livro
[The Nature of Code](https://natureofcode.com) (Daniel Shiffman) com **p5.js 1.11**,
a mesma linha de versão usada no livro. (O p5 2.x muda algumas APIs, por isso não é usado aqui.)

## Uso diário

```bash
npm run dev          # sobe o servidor em http://localhost:5173
```

Abra http://localhost:5173: a página lista todos os sketches por capítulo.
**Salvou o arquivo → a página recarrega sozinha.**

No VS Code dá para subir o servidor com `Ctrl+Shift+B`.

### Criar um sketch novo

```bash
npm run new -- 01 exemplo-1.2-bola-com-vetores
npm run new -- 02-forcas exercicio-2.3
npm run new -- 06 exemplo-6.1 --matter      # já inclui o matter.js
```

O capítulo pode ser só o número (`01`) ou o nome da pasta (`01-vetores`).
Isso cria `sketches/<capitulo>/<nome>/` com `index.html` + `sketch.js`, já com `setup()` e `draw()`.

Bibliotecas extras (flags):

| Flag       | Biblioteca  | Capítulos |
| ---------- | ----------- | --------- |
| `--matter` | matter.js   | 6         |
| `--toxi`   | toxiclibs.js (CDN) | 6  |
| `--ml5`    | ml5.js (CDN) | 10, 11   |
| `--sound`  | p5.sound    | —         |

### Separar classes em arquivos

O livro costuma pôr cada classe em um arquivo (`walker.js`, `mover.js`...).
Crie o arquivo na pasta do sketch e adicione-o no `index.html` **antes** do `sketch.js`:

```html
<script src="walker.js"></script>
<script src="sketch.js"></script>
```

## Estrutura

```
sketches/
  00-introducao/            aleatoriedade, random walk, Perlin noise
  01-vetores/
  02-forcas/
  03-oscilacao/
  04-sistemas-de-particulas/
  05-agentes-autonomos/
  06-bibliotecas-de-fisica/ matter.js, toxiclibs
  07-automatos-celulares/
  08-fractais/
  09-algoritmos-evolutivos/
  10-redes-neurais/         ml5.js
  11-neuroevolucao/         ml5.js
template/                   modelo usado pelo `npm run new`
```

## Detalhes

- p5.js e matter.js são servidos localmente em `/lib/` (funciona offline). toxiclibs e ml5 vêm de CDN.
- Autocomplete das funções do p5 no VS Code via `@types/p5` (`jsconfig.json`).
- O código fonte oficial de todos os exemplos está em https://github.com/nature-of-code/noc-book-2/tree/main/content/examples
  e o livro pode ser lido online em https://natureofcode.com.
