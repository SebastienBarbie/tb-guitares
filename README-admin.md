# Administration Sepo Guitares

## Fonctionnalités disponibles

- Connexion Supabase Auth à l'adresse `/admin/login`.
- Espace protégé `/admin`.
- Ajout, modification et suppression des instruments.
- Statuts Disponible / Réservée / Vendue.
- Champs descriptifs et galerie par URLs d'images HTTPS.
- Migration SQL avec RLS : lecture publique du catalogue, écritures réservées aux administrateurs.

## Configuration obligatoire

1. Créer un projet sur https://supabase.com.
2. Dans Supabase > SQL Editor, exécuter le fichier `supabase/migrations/202611110001_create_guitars_admin.sql`.
3. Dans Authentication > Users, créer l'utilisateur administrateur avec un mot de passe robuste.
4. Copier l'UUID de cet utilisateur et exécuter dans SQL Editor :
   `insert into public.admin_users (user_id) values ('UUID_DE_L_UTILISATEUR');`
5. Dans Supabase > Project Settings > API, récupérer Project URL et anon/public key.
6. Copier `.env.example` vers `.env.local`, puis renseigner :
   - `NEXT_PUBLIC_SUPABASE_URL`
   - `NEXT_PUBLIC_SUPABASE_ANON_KEY`
7. Redémarrer Next.js : `npm run dev`.

## Sécurité et limites

- Ne jamais mettre la clé `service_role` dans une variable `NEXT_PUBLIC_*` ni dans le navigateur.
- Le formulaire d'images accepte des URLs HTTPS. Le bucket Supabase est créé par la migration pour préparer l'upload sécurisé.
- L'upload de fichiers depuis l'interface, la gestion des demandes de contact et l'envoi serveur d'e-mails restent à développer.
- Le catalogue public utilise les données de démonstration tant que Supabase n'est pas configuré.
