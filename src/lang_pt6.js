/* ===================== Portuguese: more sentences for the thin lessons (3.2) =====================
   Four more sentences (Brazilian Portuguese) for every lesson that had only six (A1–B1 grammar units,
   every B2 unit): [english, target, rom|null, planted mistake]. Pushed by unit title before langs.js runs. */
(() => {
  const M = {
  "Ter: to have":[
    ["My aunt has two daughters.","Minha tia tem duas filhas.",null,"Minha tia tem dois filhas."],
    ["We have a big car.","Nós temos um carro grande|A gente tem um carro grande|Temos um carro grande.",null,"Nós tem um carro grande."],
    ["I'm twenty-five years old.","Eu tenho vinte e cinco anos|Tenho vinte e cinco anos.",null,"Eu sou vinte e cinco anos."],
    ["They have a lot of work.","Eles têm muito trabalho|Elas têm muito trabalho.",null,"Eles temos muito trabalho."]],
  "Contractions: no, na, do, da":[
    ["We work in the city centre.","Nós trabalhamos no centro|A gente trabalha no centro|Trabalhamos no centro.",null,"Nós trabalhamos em o centro."],
    ["This is the girl's book.","Este é o livro da menina|Esse é o livro da menina.",null,"Este é o livro de a menina."],
    ["The keys are in the bag.","As chaves estão na bolsa.",null,"As chaves estão em a bolsa."],
    ["He came from the beach.","Ele veio da praia.",null,"Ele veio de a praia."]],
  "Asking questions":[
    ["How old are you?","Quantos anos você tem ?",null,"Quantos anos você é ?"],
    ["Why are you laughing?","Por que você está rindo ?",null,"Por que você está rir ?"],
    ["Where do your parents live?","Onde seus pais moram|Onde moram seus pais ?",null,"Onde seus pais mora ?"],
    ["Where is the bathroom?","Onde fica o banheiro|Onde é o banheiro|Onde está o banheiro|Cadê o banheiro ?",null,"Onde fica a banheiro ?"]],
  "Adjectives: agreement":[
    ["a white house","uma casa branca",null,"uma casa branco"],
    ["The cars are new.","Os carros são novos.",null,"Os carros são novo."],
    ["pretty flowers","flores bonitas",null,"flores bonitos"],
    ["My father is tired.","Meu pai está cansado|O meu pai está cansado.",null,"Meu pai está cansada."]],
  "Ir + infinitive: the future":[
    ["I'm going to study tonight.","Eu vou estudar hoje à noite|Vou estudar hoje à noite|Vou estudar hoje de noite.",null,"Eu vou estudo hoje à noite."],
    ["We're going to have dinner at home.","Nós vamos jantar em casa|A gente vai jantar em casa|Vamos jantar em casa.",null,"Nós vamos jantamos em casa."],
    ["She isn't going to come.","Ela não vai vir.",null,"Ela vai não vir."],
    ["What are you going to buy?","O que você vai comprar ?",null,"O que você vai compra ?"]],
  "The imperfect":[
    ["When I was a child, I played in the street.","Quando eu era criança, eu brincava na rua|Quando eu era criança, brincava na rua|Quando era criança, brincava na rua.",null,"Quando eu fui criança, eu brincava na rua."],
    ["We used to live in Recife.","Nós morávamos em Recife|A gente morava em Recife|Morávamos em Recife.",null,"Nós moramos em Recife."],
    ["The house had a big garden.","A casa tinha um jardim grande.",null,"A casa tinham um jardim grande."],
    ["He always read before sleeping.","Ele sempre lia antes de dormir.",null,"Ele sempre lia antes dormir."]],
  "Possessives: meu, minha, seu":[
    ["my cousins (women)","minhas primas",null,"meus primas"],
    ["her car","o carro dela|seu carro|o seu carro",null,"o carro dele"],
    ["our school","nossa escola|a nossa escola",null,"nosso escola"],
    ["Your bag is here.","Sua bolsa está aqui|A sua bolsa está aqui.",null,"Seu bolsa está aqui."]],
  "Estar + -ndo: right now":[
    ["I'm working now.","Estou trabalhando agora|Eu estou trabalhando agora.",null,"Estou trabalho agora."],
    ["The kids are sleeping.","As crianças estão dormindo.",null,"As crianças está dormindo."],
    ["What are you reading?","O que você está lendo ?",null,"O que você está lê ?"],
    ["We're waiting for the bus.","Estamos esperando o ônibus|Nós estamos esperando o ônibus|A gente está esperando o ônibus.",null,"Estamos esperar o ônibus."]],
  "The conditional":[
    ["I would like a juice.","Eu gostaria de um suco|Gostaria de um suco.",null,"Eu gostaria um suco."],
    ["Could you close the door?","Você poderia fechar a porta ?",null,"Você poderia fecha a porta ?"],
    ["If I had money, I would travel more.","Se eu tivesse dinheiro, viajaria mais|Se eu tivesse dinheiro, eu viajaria mais.",null,"Se eu tenho dinheiro, viajaria mais."],
    ["It would be great.","Seria ótimo.",null,"Será ótimo."]],
  "The present subjunctive":[
    ["I hope you like it.","Espero que você goste|Eu espero que você goste.",null,"Espero que você gosta."],
    ["It's important that you rest.","É importante que você descanse.",null,"É importante que você descansa."],
    ["I doubt that he knows.","Duvido que ele saiba|Eu duvido que ele saiba.",null,"Duvido que ele sabe."],
    ["I want you to come with me.","Quero que você venha comigo|Eu quero que você venha comigo.",null,"Quero que você vem comigo."]],
  "Object pronouns":[
    ["My mother called me this morning.","Minha mãe me ligou hoje de manhã|Minha mãe me ligou hoje cedo.",null,"Minha mãe ligou me hoje de manhã."],
    ["I'll see you tomorrow.","Te vejo amanhã|Eu te vejo amanhã|Vejo você amanhã.",null,"Eu vejo te amanhã."],
    ["I don't know him.","Eu não o conheço|Não o conheço|Eu não conheço ele|Não conheço ele.",null,"Eu não conheço o."],
    ["He gave me a gift.","Ele me deu um presente.",null,"Ele deu eu um presente."]],
  "Por and para":[
    ["I'm studying to be a doctor.","Estudo para ser médico|Eu estudo para ser médico|Estudo para ser médica|Eu estudo para ser médica.",null,"Estudo por ser médico."],
    ["Thank you for the help.","Obrigado pela ajuda|Obrigada pela ajuda.",null,"Obrigado para a ajuda."],
    ["We passed through Lisbon.","Nós passamos por Lisboa|Passamos por Lisboa|A gente passou por Lisboa.",null,"Nós passamos para Lisboa."],
    ["We're going to São Paulo.","Nós vamos para São Paulo|Vamos para São Paulo|A gente vai para São Paulo.",null,"Nós vamos por São Paulo."]],
  "Relatives: que, quem, onde":[
    ["the man who lives here","o homem que mora aqui",null,"o homem quem mora aqui"],
    ["the city where I was born","a cidade onde eu nasci|a cidade em que eu nasci|a cidade onde nasci",null,"a cidade que eu nasci"],
    ["the friend I talked to","o amigo com quem eu falei|o amigo com quem falei",null,"o amigo quem eu falei"],
    ["The book that you gave me is great.","O livro que você me deu é ótimo.",null,"O livro quem você me deu é ótimo."]],
  "News and society":[
    ["According to the newspaper, prices went up.","Segundo o jornal, os preços subiram|De acordo com o jornal, os preços subiram.",null,"Segundo o jornal, os preços subiu."],
    ["The president will speak tonight.","O presidente vai falar hoje à noite|A presidente vai falar hoje à noite|O presidente falará hoje à noite.",null,"O presidente vai fala hoje à noite."],
    ["Thousands of people protested.","Milhares de pessoas protestaram.",null,"Milhares de pessoas protestou."],
    ["The minister resigned yesterday.","O ministro renunciou ontem|O ministro pediu demissão ontem.",null,"O ministro renunciaram ontem."]],
  "The environment":[
    ["We must save water.","É preciso economizar água|Precisamos economizar água|Temos que economizar água.",null,"É preciso de economizar água."],
    ["The air is more and more polluted.","O ar está cada vez mais poluído.",null,"O ar está mais e mais poluído."],
    ["Don't throw trash on the ground.","Não jogue lixo no chão|Não joga lixo no chão.",null,"Não jogue lixo em o chão."],
    ["The forests are burning.","As florestas estão queimando|As florestas estão pegando fogo.",null,"As florestas está queimando."]],
  "Careers and interviews":[
    ["I've been studying English for two years.","Estudo inglês há dois anos|Eu estudo inglês há dois anos|Faz dois anos que estudo inglês.",null,"Eu estudei inglês há dois anos."],
    ["She got the job.","Ela conseguiu o emprego|Ela conseguiu a vaga.",null,"Ela conseguiu a emprego."],
    ["What is the salary?","Qual é o salário ?",null,"Qual é a salário ?"],
    ["He works from home.","Ele trabalha de casa|Ele trabalha em casa.",null,"Ele trabalha da casa."]],
  "Health and lifestyle":[
    ["I stopped eating sugar.","Eu parei de comer açúcar|Parei de comer açúcar.",null,"Eu parei comer açúcar."],
    ["You should drink more water.","Você deveria beber mais água|Você devia beber mais água|Você deve beber mais água.",null,"Você deveria bebe mais água."],
    ["He walks every morning.","Ele caminha todas as manhãs|Ele caminha toda manhã|Ele anda todas as manhãs.",null,"Ele caminha todas manhãs."],
    ["I feel much better.","Eu me sinto muito melhor|Me sinto muito melhor|Estou me sentindo muito melhor.",null,"Eu sinto muito melhor."]],
  "Science and technology":[
    ["This app lets you learn faster.","Este aplicativo permite aprender mais rápido|Esse aplicativo permite aprender mais rápido|Esse app permite aprender mais rápido.",null,"Este aplicativo permite de aprender mais rápido."],
    ["The study was published in 2024.","O estudo foi publicado em 2024.",null,"O estudo foi publicada em 2024."],
    ["Scientists discovered a new species.","Os cientistas descobriram uma nova espécie.",null,"Os cientistas descobriu uma nova espécie."],
    ["My phone needs an update.","Meu celular precisa de uma atualização|O meu celular precisa de uma atualização.",null,"Meu celular precisa de um atualização."]],
  "Money and banking":[
    ["Can you lend me fifty reais?","Você pode me emprestar cinquenta reais|Pode me emprestar cinquenta reais ?",null,"Você pode me pegar emprestado cinquenta reais ?"],
    ["I borrowed a book from the library.","Peguei um livro emprestado na biblioteca|Eu peguei um livro emprestado na biblioteca|Peguei um livro emprestado da biblioteca.",null,"Eu emprestei um livro da biblioteca."],
    ["We spend a lot on food.","Gastamos muito com comida|Nós gastamos muito com comida|A gente gasta muito com comida|Gastamos muito em comida.",null,"Gastamos muito de comida."],
    ["I want to open a savings account.","Quero abrir uma conta poupança|Eu quero abrir uma conta poupança|Quero abrir uma poupança|Eu quero abrir uma poupança.",null,"Quero abrir um conta poupança."]],
  "Culture and the arts":[
    ["I like jazz a lot.","Eu gosto muito de jazz|Gosto muito de jazz.",null,"Eu gosto muito jazz."],
    ["The story takes place in Rio.","A história se passa no Rio|A história acontece no Rio.",null,"A história se passa em o Rio."],
    ["The book was written by a Brazilian writer.","O livro foi escrito por um escritor brasileiro|O livro foi escrito por uma escritora brasileira.",null,"O livro foi escrita por um escritor brasileiro."],
    ["Did you like the film?","Você gostou do filme ?",null,"Você gostou o filme ?"]],
  "The future subjunctive":[
    ["When you get home, send me a message.","Quando você chegar em casa, me manda uma mensagem|Quando chegar em casa, me mande uma mensagem|Quando você chegar em casa, me mande uma mensagem.",null,"Quando você chegará em casa, me manda uma mensagem."],
    ["If you can, come early.","Se você puder, venha cedo|Se puder, venha cedo|Se você puder, vem cedo.",null,"Se você poder, venha cedo."],
    ["As soon as I know, I'll tell you.","Assim que eu souber, te conto|Assim que eu souber, eu te conto|Assim que souber, te conto.",null,"Assim que eu saber, te conto."],
    ["whatever you want","o que você quiser",null,"o que você querer"]],
  "The imperfect subjunctive: if I had…":[
    ["If I were you, I would rest.","Se eu fosse você, descansaria|Se eu fosse você, eu descansaria.",null,"Se eu era você, descansaria."],
    ["If we had time, we would go to the beach.","Se tivéssemos tempo, iríamos à praia|Se a gente tivesse tempo, ia à praia|Se tivéssemos tempo, iríamos para a praia.",null,"Se temos tempo, iríamos à praia."],
    ["I wanted you to come.","Eu queria que você viesse|Queria que você viesse.",null,"Eu queria que você vem."],
    ["She asked me to wait.","Ela pediu que eu esperasse|Ela me pediu que eu esperasse|Ela me pediu para esperar.",null,"Ela pediu que eu espero."]],
  "The personal infinitive":[
    ["It's time for us to leave.","Está na hora de irmos|É hora de irmos|Está na hora de a gente ir.",null,"Está na hora de nós ir."],
    ["I brought this for you all to see.","Trouxe isto para vocês verem|Eu trouxe isso para vocês verem|Trouxe isso para vocês verem.",null,"Trouxe isto para vocês ver."],
    ["Before they leave, call me.","Antes de eles saírem, me liga|Antes de saírem, me ligue|Antes de eles saírem, me ligue.",null,"Antes de eles sair, me liga."],
    ["It's important for us to study.","É importante estudarmos|É importante nós estudarmos|É importante a gente estudar.",null,"É importante nós estudar."]],
  "The passive voice":[
    ["The house was built in 1950.","A casa foi construída em 1950.",null,"A casa foi construído em 1950."],
    ["The tickets were sold in an hour.","Os ingressos foram vendidos em uma hora|Os ingressos foram vendidos numa hora.",null,"Os ingressos foi vendidos em uma hora."],
    ["The thief was caught by the police.","O ladrão foi preso pela polícia.",null,"O ladrão foi preso por a polícia."],
    ["The results will be announced tomorrow.","Os resultados serão anunciados amanhã.",null,"Os resultados serão anunciado amanhã."]]
  };
  WL.pt.units.forEach(u => { if(M[u.t]) u.s.push(...M[u.t]); });
})();
