/* ===================== French: more sentences for the thin lessons (3.2) =====================
   Emmanuel: "the syllabus is kinda rigid ... you need to add more varied content for all the languages".
   Four more sentences for every lesson that had only six (A1–B1 grammar units, every B2 unit):
   [english, target, rom|null, planted mistake]. Pushed into the units by title before langs.js runs. */
(() => {
  const M = {
  "Avoir: to have":[
    ["My sister has blue eyes.","Ma sœur a les yeux bleus.",null,"Ma sœur est les yeux bleus."],
    ["We are cold.","Nous avons froid|On a froid.",null,"Nous sommes froid."],
    ["Do you have any brothers?","Tu as des frères|Est-ce que tu as des frères|As-tu des frères ?",null,"Tu es des frères ?"],
    ["He is afraid of dogs.","Il a peur des chiens.",null,"Il est peur des chiens."]],
  "Aller and faire":[
    ["We're going to the cinema.","Nous allons au cinéma|On va au cinéma.",null,"Nous allons à le cinéma."],
    ["What are you doing this weekend?","Qu'est-ce que tu fais ce week-end|Que fais-tu ce week-end|Tu fais quoi ce week-end ?",null,"Qu'est-ce que tu fait ce week-end ?"],
    ["She does the shopping on Saturdays.","Elle fait les courses le samedi.",null,"Elle fais les courses le samedi."],
    ["You are going to the bank.","Vous allez à la banque|Tu vas à la banque.",null,"Vous allons à la banque."]],
  "Asking questions":[
    ["Where are my glasses?","Où sont mes lunettes ?",null,"Où est mes lunettes ?"],
    ["Which bus goes to the centre?","Quel bus va au centre|Quel bus va au centre-ville ?",null,"Quelle bus va au centre ?"],
    ["Do you like coffee?","Est-ce que tu aimes le café|Tu aimes le café|Aimes-tu le café ?",null,"Est-ce que tu aime le café ?"],
    ["Who is that?","Qui est-ce|C'est qui ?",null,"Qui est-ce que ?"]],
  "Adjectives: agreement and place":[
    ["a black cat","un chat noir",null,"un noir chat"],
    ["a big table","une grande table",null,"une grand table"],
    ["The flowers are beautiful.","Les fleurs sont belles.",null,"Les fleurs sont beaux."],
    ["an old friend","un vieil ami|une vieille amie",null,"un vieux ami"]],
  "Passé composé with être":[
    ["I was born in 1990.","Je suis né en 1990|Je suis née en 1990.",null,"J'ai né en 1990."],
    ["We went out last night.","Nous sommes sortis hier soir|Nous sommes sorties hier soir|On est sortis hier soir.",null,"Nous avons sortis hier soir."],
    ["She came back on Monday.","Elle est rentrée lundi|Elle est revenue lundi.",null,"Elle a revenu lundi."],
    ["They went up to the second floor.","Ils sont montés au deuxième étage|Elles sont montées au deuxième étage.",null,"Ils ont montés au deuxième étage."]],
  "The imparfait":[
    ["I used to play football.","Je jouais au foot|Je jouais au football.",null,"Je jouait au foot."],
    ["The house was very big.","La maison était très grande.",null,"La maison étais très grande."],
    ["We were watching TV.","Nous regardions la télé|On regardait la télé|Nous regardions la télévision.",null,"Nous regardons la télé."],
    ["He was always late.","Il était toujours en retard.",null,"Il étaient toujours en retard."]],
  "Near future: aller + infinitive":[
    ["I'm going to sleep.","Je vais dormir.",null,"Je vais dors."],
    ["We're going to be late.","Nous allons être en retard|On va être en retard.",null,"Nous allons sommes en retard."],
    ["You aren't going to like it.","Tu ne vas pas aimer ça|Vous n'allez pas aimer ça.",null,"Tu ne vas aimer pas ça."],
    ["What are you going to do?","Qu'est-ce que tu vas faire|Que vas-tu faire|Tu vas faire quoi ?",null,"Qu'est-ce que tu vas fais ?"]],
  "Possessives: mon, ma, mes":[
    ["my school","mon école",null,"ma école"],
    ["your keys","tes clés|vos clés",null,"ton clés"],
    ["her brother","son frère",null,"sa frère"],
    ["Our children are at school.","Nos enfants sont à l'école.",null,"Notre enfants sont à l'école."]],
  "Object pronouns: le, la, lui, leur":[
    ["I know her.","Je la connais.",null,"Je connais la."],
    ["We're going to call them.","Nous allons les appeler|On va les appeler.",null,"Nous les allons appeler."],
    ["I'm sending them a letter.","Je leur envoie une lettre.",null,"Je les envoie une lettre."],
    ["He doesn't understand me.","Il ne me comprend pas.",null,"Il ne comprend pas me."]],
  "Y and en":[
    ["We're going back there next year.","Nous y retournons l'année prochaine|On y retourne l'année prochaine|Nous y retournerons l'année prochaine.",null,"Nous retournons y l'année prochaine."],
    ["How many do you have? I have two.","Combien en as-tu ? J'en ai deux|Tu en as combien ? J'en ai deux.",null,"Combien en as-tu ? J'ai deux."],
    ["She doesn't want any.","Elle n'en veut pas.",null,"Elle ne veut pas en."],
    ["Are you going there?","Tu y vas|Vous y allez|Est-ce que tu y vas ?",null,"Tu vas y ?"]],
  "The conditional":[
    ["We would like to order.","Nous voudrions commander|On voudrait commander|Nous aimerions commander.",null,"Nous voudrons commander."],
    ["What would you do?","Qu'est-ce que tu ferais|Que ferais-tu|Que feriez-vous ?",null,"Qu'est-ce que tu fairais ?"],
    ["It would be better to wait.","Ce serait mieux d'attendre|Il vaudrait mieux attendre.",null,"Ce serait mieux de attendre."],
    ["If I were rich, I would buy a boat.","Si j'étais riche, j'achèterais un bateau.",null,"Si je serais riche, j'achèterais un bateau."]],
  "The subjunctive: il faut que":[
    ["We have to go.","Il faut que nous partions|Il faut qu'on parte|Il faut que nous y allions.",null,"Il faut que nous partons."],
    ["I want him to know.","Je veux qu'il sache.",null,"Je veux qu'il sait."],
    ["You have to be patient.","Il faut que tu sois patient|Il faut que tu sois patiente|Il faut que vous soyez patient.",null,"Il faut que tu es patient."],
    ["She has to take the bus.","Il faut qu'elle prenne le bus.",null,"Il faut qu'elle prend le bus."]],
  "Relative pronouns: qui, que, où":[
    ["the house where we live","la maison où nous habitons|la maison où on habite",null,"la maison que nous habitons"],
    ["the film that we saw","le film que nous avons vu|le film qu'on a vu",null,"le film qui nous avons vu"],
    ["The woman who works here is nice.","La femme qui travaille ici est gentille.",null,"La femme que travaille ici est gentille."],
    ["the year when I met him","l'année où je l'ai rencontré",null,"l'année que je l'ai rencontré"]],
  "News and society":[
    ["The president will speak tonight.","Le président parlera ce soir|Le président va parler ce soir|La présidente parlera ce soir.",null,"Le président parlera cette soir."],
    ["Prices have risen a lot this year.","Les prix ont beaucoup augmenté cette année.",null,"Les prix sont beaucoup augmenté cette année."],
    ["Apparently the minister is going to resign.","Il paraît que le ministre va démissionner.",null,"Il paraît que le ministre va démissionne."],
    ["Thousands of people demonstrated in the streets.","Des milliers de personnes ont manifesté dans les rues.",null,"Des milliers des personnes ont manifesté dans les rues."]],
  "The environment":[
    ["We should use less plastic.","Nous devrions utiliser moins de plastique|On devrait utiliser moins de plastique.",null,"Nous devrions utiliser moins du plastique."],
    ["The forests are disappearing.","Les forêts disparaissent.",null,"Les forêts disparaît."],
    ["Take public transport.","Prenez les transports en commun|Prends les transports en commun.",null,"Prenez les transports en commune."],
    ["Climate change worries young people.","Le changement climatique inquiète les jeunes|Le réchauffement climatique inquiète les jeunes.",null,"Le changement climatique inquiète aux jeunes."]],
  "Careers and interviews":[
    ["I've been looking for a job for six months.","Je cherche un emploi depuis six mois|Je cherche du travail depuis six mois|Je cherche un travail depuis six mois.",null,"J'ai cherché un emploi depuis six mois."],
    ["Send me your CV.","Envoyez-moi votre CV|Envoie-moi ton CV.",null,"Envoyez-me votre CV."],
    ["What are your strengths?","Quels sont vos points forts|Quelles sont vos qualités ?",null,"Quelles sont vos points forts ?"],
    ["She was promoted last year.","Elle a été promue l'année dernière|Elle a eu une promotion l'année dernière.",null,"Elle a été promu l'année dernière."]],
  "Health and lifestyle":[
    ["I go to the gym twice a week.","Je vais à la salle de sport deux fois par semaine|Je vais à la salle deux fois par semaine.",null,"Je vais à la salle de sport deux fois pour semaine."],
    ["He drinks too much coffee.","Il boit trop de café.",null,"Il boit trop du café."],
    ["You should sleep more.","Tu devrais dormir plus|Tu devrais dormir davantage|Vous devriez dormir plus.",null,"Tu devrais dors plus."],
    ["She has stopped eating meat.","Elle a arrêté de manger de la viande|Elle ne mange plus de viande.",null,"Elle a arrêté manger de la viande."]],
  "Science and technology":[
    ["This app makes it possible to learn languages.","Cette application permet d'apprendre des langues|Cette appli permet d'apprendre des langues.",null,"Cette application permet apprendre des langues."],
    ["The results were published last week.","Les résultats ont été publiés la semaine dernière.",null,"Les résultats ont été publié la semaine dernière."],
    ["Scientists are studying the brain.","Les scientifiques étudient le cerveau.",null,"Les scientifiques étudie le cerveau."],
    ["I need a faster computer.","J'ai besoin d'un ordinateur plus rapide.",null,"J'ai besoin un ordinateur plus rapide."]],
  "Money and banking":[
    ["I'd like to open an account.","Je voudrais ouvrir un compte|J'aimerais ouvrir un compte.",null,"Je voudrais ouvrir une compte."],
    ["He lent me his car.","Il m'a prêté sa voiture.",null,"Il m'a emprunté sa voiture."],
    ["We are saving for a house.","Nous économisons pour une maison|On économise pour une maison|Nous économisons pour acheter une maison.",null,"Nous économisons pour un maison."],
    ["The bank is closed on Sundays.","La banque est fermée le dimanche.",null,"La banque est fermé le dimanche."]],
  "Culture and the arts":[
    ["Did you like the concert?","Le concert t'a plu|Est-ce que le concert t'a plu|Tu as aimé le concert|Le concert vous a plu ?",null,"Le concert t'a plaît ?"],
    ["The film takes place in Quebec.","Le film se déroule au Québec|Le film se passe au Québec.",null,"Le film déroule au Québec."],
    ["This painting was painted by Monet.","Ce tableau a été peint par Monet.",null,"Ce tableau a été peinte par Monet."],
    ["The singer gave a concert in Lyon.","Le chanteur a donné un concert à Lyon|La chanteuse a donné un concert à Lyon.",null,"Le chanteur a donné une concert à Lyon."]],
  "The subjunctive: doubt and feelings":[
    ["I'm sorry you are sick.","Je suis désolé que tu sois malade|Je suis désolée que tu sois malade|Je suis désolé que vous soyez malade.",null,"Je suis désolé que tu es malade."],
    ["It's possible that she knows.","Il est possible qu'elle sache|C'est possible qu'elle sache.",null,"Il est possible qu'elle sait."],
    ["I'm afraid he'll get lost.","J'ai peur qu'il se perde.",null,"J'ai peur qu'il se perd."],
    ["I don't think it's true.","Je ne pense pas que ce soit vrai|Je ne crois pas que ce soit vrai.",null,"Je ne pense pas que c'est vrai."]],
  "The plus-que-parfait":[
    ["I had never seen the sea.","Je n'avais jamais vu la mer.",null,"Je n'étais jamais vu la mer."],
    ["She had already eaten.","Elle avait déjà mangé.",null,"Elle était déjà mangé."],
    ["We had gone to bed early.","Nous nous étions couchés tôt|Nous nous étions couchées tôt|On s'était couchés tôt.",null,"Nous nous avions couchés tôt."],
    ["He said he had lost his job.","Il a dit qu'il avait perdu son travail|Il a dit qu'il avait perdu son emploi.",null,"Il a dit qu'il était perdu son travail."]],
  "The past conditional":[
    ["You should have told me.","Tu aurais dû me le dire|Vous auriez dû me le dire|Tu aurais dû me dire.",null,"Tu avais dû me le dire."],
    ["I would have liked to see that.","J'aurais aimé voir ça|J'aurais aimé voir cela.",null,"Je serais aimé voir ça."],
    ["If it had rained, we would have stayed home.","S'il avait plu, nous serions restés à la maison|S'il avait plu, on serait restés à la maison.",null,"S'il aurait plu, nous serions restés à la maison."],
    ["She could have helped us.","Elle aurait pu nous aider.",null,"Elle aurait pouvoir nous aider."]],
  "The passive voice":[
    ["The thief was arrested.","Le voleur a été arrêté|On a arrêté le voleur.",null,"Le voleur a été arrêtés."],
    ["The windows are cleaned every week.","Les fenêtres sont nettoyées chaque semaine|On nettoie les fenêtres chaque semaine.",null,"Les fenêtres sont nettoyés chaque semaine."],
    ["The film was directed by a woman.","Le film a été réalisé par une femme.",null,"Le film a été réalisé de une femme."],
    ["The decision will be announced tomorrow.","La décision sera annoncée demain|On annoncera la décision demain.",null,"La décision sera annoncé demain."]]
  };
  WL.fr.units.forEach(u => { if(M[u.t]) u.s.push(...M[u.t]); });
})();
