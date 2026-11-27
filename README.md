# Clinica Patas & Cia

Sistema Web para cadastro de **tutores** e **animais**, desenvolvido para a
disciplina de Desenvolvimento de Sistemas para Internet (Percursos 1 a 4).

Cenario escolhido: **Clinica veterinaria de bairro** (Tutor 1---N Animal).

## Stack utilizada

- **Backend:** Node.js puro (modulo `http` nativo, sem framework), em
  arquitetura de camadas (rotas -> controllers -> services -> repositories).
- **Banco de dados:** SQLite, via o modulo nativo `node:sqlite` do Node.js
  (nao precisa instalar nenhum pacote externo).
- **Frontend:** HTML, CSS e JavaScript puro (sem build step), consumindo a
  API REST via `fetch`.

Nenhuma dependencia externa via `npm install` e necessaria: tudo roda apenas
com o Node.js instalado.

## Requisitos

- Node.js **22.5 ou superior** (testado na v22.23.5). O modulo `node:sqlite`
  ainda e experimental, entao o terminal vai mostrar um aviso
  `ExperimentalWarning` ao iniciar -- isso e esperado e nao e erro.

## Como rodar localmente

```bash
npm start
# ou, para reiniciar sozinho a cada alteracao:
npm run dev
```

Depois acesse **http://localhost:3000** no navegador. O arquivo do banco de
dados e criado automaticamente em `data/clinica.db` na primeira execucao.

Para publicar em outra porta (necessario em muitos provedores de hospedagem),
defina a variavel de ambiente `PORT`.

## Estrutura do projeto (arquitetura em camadas)

```
server/
  server.js               -> sobe o servidor HTTP e serve os arquivos estaticos
  router.js                -> mapeia metodo+caminho para o controller
  db.js                    -> conexao SQLite e criacao do schema
  controllers/              -> le a requisicao HTTP e devolve a resposta
  services/                  -> regras de negocio e validacao (sem SQL)
  repositories/               -> unico lugar que executa SQL
  utils/                       -> helpers compartilhados (erros, validacao)
public/
  index.html                -> Tela 1: lista de tutores
  tutor-form.html             -> Tela 2: cadastro/edicao de tutor
  animais.html                  -> Tela 3: lista + cadastro/edicao de animais do tutor
  css/, js/                       -> estilo e logica compartilhada do front-end
```

## Endpoints da API

| Metodo | Caminho                        | Descricao                          |
|--------|---------------------------------|-------------------------------------|
| GET    | /api/tutores                    | Lista todos os tutores              |
| POST   | /api/tutores                    | Cria um tutor                       |
| GET    | /api/tutores/:id                | Busca um tutor                      |
| PUT    | /api/tutores/:id                | Atualiza um tutor                   |
| DELETE | /api/tutores/:id                | Exclui um tutor (bloqueado se houver animais) |
| GET    | /api/tutores/:id/animais        | Lista os animais de um tutor        |
| POST   | /api/tutores/:id/animais        | Cria um animal para o tutor         |
| GET    | /api/animais/:id                 | Busca um animal                     |
| PUT    | /api/animais/:id                 | Atualiza um animal                   |
| DELETE | /api/animais/:id                 | Exclui um animal                     |

## Regras de validacao implementadas

- Nome do tutor e do animal: obrigatorios.
- Telefone do tutor: obrigatorio e precisa seguir o formato `(99) 99999-9999`.
- E-mail do tutor (se informado): precisa ter formato valido.
- Especie do animal: obrigatoria.
- Idade do animal (se informada): precisa ser um numero inteiro >= 0.
- **Nao e possivel excluir um tutor que ainda tenha animais cadastrados**
  (retorna HTTP 409 com mensagem explicativa).

## Publicando no GitHub

```bash
git init
git add .
git commit -m "Projeto inicial: CRUD de tutores e animais"
git branch -M main
git remote add origin https://github.com/caioalmeidapg/Clinica-Patas-Cia.git
git push -u origin main
```

Lembre-se: o repositorio precisa ser **publico** e permanecer acessivel pelo
menos ate 10/12.

## Publicando a aplicacao (sugestao: Render.com, gratuito)

1. Crie uma conta em https://render.com e conecte sua conta do GitHub.
2. Clique em "New +" -> "Web Service" e selecione este repositorio.
3. Configure:
   - **Build Command:** (deixe em branco, nao ha dependencias para instalar)
   - **Start Command:** `npm start`
   - **Environment:** Node
4. Clique em "Create Web Service". Em alguns minutos o Render fornece uma URL
   publica (ex: `https://clinica-patas-e-cia.onrender.com`).
5. Guarde essa URL para colocar no PDF de entrega.

Alternativas equivalentes: Railway.app ou Fly.io (o processo e parecido:
conectar o repositorio do GitHub e apontar o comando `npm start`).

## Declaracao de uso de IA

Este projeto foi desenvolvido com apoio de IA generativa (Claude, da
Anthropic) para a geracao do codigo-base da aplicacao (backend, frontend e
scripts de teste). A equipe revisou, testou e e responsavel por todo o
codigo entregue. Ajuste esta declaracao conforme o uso real feito pela sua
equipe antes de colocar no PDF -- ela e obrigatoria (a falta dela gera
penalidade de -2,0 pontos, conforme o enunciado).
