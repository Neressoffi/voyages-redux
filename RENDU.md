# Rendu — Projet Voyages Redux

Bonjour,

Voici mon travail sur le projet Voyages avec React, Redux Toolkit et l’API du cours.

**API utilisée :** https://qyklv804.webmo.me/api  

Pour tester en admin :
- login : admin  
- mot de passe : Admin@123  

--- login : Testuser

## Ce que j’ai réalisé

### Connexion et profil

J’ai fait la page profil où on voit nos infos (prénom, nom, email, login, etc.) sans afficher les tokens.  
J’ai ajouté le logout dans authSlice et un bouton Déconnexion dans le menu.  
L’inscription fonctionne avec registerUser et les addCase. Après l’inscription, on est redirigé vers la page login.  
Les admins ont accès au Dashboard grâce à AdminRoute et un lien dans la navbar.  
Pour les avatars j’utilise DiceBear à l’inscription et sur le profil.

### Contact

Le formulaire contact envoie les messages à l’API. Si on est connecté, le nom et l’email se remplissent tout seuls et j’envoie aussi le user_id.  
L’admin peut voir la liste des messages dans le dashboard.

### Dashboard admin

J’ai une page admin avec plusieurs onglets : contacts, utilisateurs, destinations, ajouter une destination et commentaires.  
L’admin peut aussi changer le mot de passe d’un utilisateur.

### Destinations

On peut voir la liste, le détail avec le slug, et filtrer par région.  
L’admin peut créer une destination. Pour supprimer, en principe seul le créateur peut le faire (sinon un message d’avertissement s’affiche).  
Il y a une confirmation avant la suppression.

### Commentaires et favoris

Sur la page détail on peut commenter et mettre en favori si on est connecté.  
Sur le profil j’ai des onglets pour mes favoris et mes commentaires.

**Problème :** les commentaires ne s’affichent pas toujours bien (erreur 404 sur l’API). Les favoris marchent parfois, il faut être bien connecté.

### Autres

Recherche par mot-clé et par région, thème clair/sombre, modals pour confirmer les suppressions.  
Carte Google sur le détail quand l’API donne les coordonnées.

---

## Fichiers importants

- auth : authSlice, LoginPage, RegisterPage, ProfilePage, Navbar, AdminRoute  
- contact : contactSlice, ContactPage  
- destinations : destinationsSlice + pages destinations et dashboard  
- favoris / commentaires : favoritesSlice, commentsSlice  
- users : usersSlice (profil et mots de passe)  
- recherche et thème : searchSlice, themeSlice  
- store : store.js avec tous les reducers  

---

## Comment tester chez moi

1. `npm run dev` dans le dossier Voyages-redux  
2. Créer un compte → se connecter → aller sur le profil  
3. Se connecter en admin → tester le dashboard  
4. Créer une destination, tester contact, recherche, thème  

---

## Ce qui reste à améliorer

- Les commentaires (URL ou réponse API)  
- Les favoris (afficher les erreurs, vérifier le token)  
- Modifier son mot de passe sur le profil (l’API utilise peut-être une autre route que celle du code)  
- Pas de modification d’une destination existante, seulement créer et supprimer  

---

## Conclusion

Je pense avoir fait l’essentiel de la consigne. La partie auth, profil, dashboard et destinations est correcte.  
Il me reste surtout à corriger les commentaires, les favoris et le changement de mot de passe pour que tout marche bien à la présentation.

Merci de votre lecture.