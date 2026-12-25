// Définition des types de sections : sert à la fois au backoffice (formulaires) et au rendu du site.
const t=(k,label,type='text',x={})=>({k,label,type,...x});
const bg=t('bg','Couleur de fond','select',{options:['gris','blanc','violet','orange','vert']});
const anchor=t('anchor','Ancre (pour un lien du menu, ex. : axes)');
const btn=[t('btn','Texte du bouton'),t('url','Lien du bouton','link')];
const title=t('title','Titre');
const S={
 hero_mosaic:{label:'Bannière mosaïque (3 photos)',f:[title,t('text','Texte','textarea'),...btn,t('image1','Photo en haut','image'),t('image2','Photo à droite','image'),t('image3','Photo en bas','image')]},
 hero_image:{label:'Bannière avec une photo',f:[title,t('text','Texte','textarea'),...btn,t('image','Photo','image')]},
 page_title:{label:'Titre de page',f:[title]},
 text:{label:'Texte',f:[title,t('titleSize','Taille du titre','select',{options:['grand','moyen','citation']}),t('subtitle','Sous-titre'),t('body','Texte','rich'),t('width','Largeur du texte','select',{options:['moyenne','large']}),t('italic','Texte en italique','bool'),...btn]},
 text_image:{label:'Texte et image',f:[title,t('body','Texte','rich'),t('image','Image','image'),t('side','Position de l’image','select',{options:['droite','gauche']}),t('shape','Forme de l’image','select',{options:['feuille','arche','cercle','rectangle']}),...btn]},
 projects:{label:'Cartes projets',f:[title,t('items','Projets','list',{item:'title',f:[title,t('text','Texte','textarea'),t('url','Lien','link')]})]},
 axes:{label:'Axes d’intervention',f:[t('kicker','Sur-titre'),title,t('items','Axes','list',{item:'title',f:[title,t('text','Texte','textarea'),t('color','Couleur','color')]})]},
 stats:{label:'Chiffres clés',f:[title,t('image','Photo centrale','image'),t('items','Chiffres','list',{item:'number',f:[t('number','Chiffre','textarea'),t('label','Légende','textarea')]}),...btn]},
 team:{label:'Équipe',f:[title,t('items','Membres','list',{item:'name',f:[t('image','Photo','image'),t('name','Nom'),t('role','Fonction','textarea')]})]},
 cta:{label:'Bandeau avec bouton',f:[title,t('text','Texte','textarea'),...btn]},
 logos:{label:'Logos partenaires',f:[title,t('items','Logos','list',{item:'name',f:[t('image','Logo','image'),t('name','Nom du partenaire'),t('url','Lien','link')]})]},
 gallery:{label:'Galerie photos',f:[title,t('items','Photos','list',{item:'alt',multi:'image',f:[t('image','Photo','image'),t('alt','Description')]})]},
 images:{label:'Rangée d’images',f:[title,t('shape','Forme','select',{options:['rectangle','arches','feuilles']}),t('items','Images','list',{item:'alt',multi:'image',f:[t('image','Image','image'),t('alt','Description')]})]},
 features:{label:'Cartes avec icônes',f:[title,t('items','Cartes','list',{item:'title',f:[t('image','Icône','image'),title,t('text','Texte','textarea')]})]},
 accordion:{label:'Accordéon (questions, articles)',f:[title,t('items','Éléments','list',{item:'title',f:[title,t('text','Texte','rich')]})]},
 contact:{label:'Formulaire de contact',f:[title,t('text','Texte d’introduction','textarea'),t('objects','Objets proposés (un par ligne)','textarea'),t('linkedinReq','Profil LinkedIn obligatoire','bool'),t('btn','Texte du bouton'),t('thanks','Message de remerciement','textarea')]},
 donate:{label:'Don en ligne (CMI)',note:'Visible sur le site uniquement quand le paiement CMI est activé dans Réglages.',f:[title,t('text','Texte','textarea'),t('amounts','Montants proposés en DH, séparés par des virgules'),t('btn','Texte du bouton')]},
 video:{label:'Vidéo',f:[title,t('video','Lien YouTube, Vimeo ou fichier mp4')]},
 html:{label:'Code HTML libre',f:[t('html','Code HTML','code')]}
};
for(const k in S)S[k].f.push(bg,anchor);
const L=[t('label','Texte'),t('url','Lien','link')];
const SITE=[
 {g:'Identité',f:[t('name','Nom'),t('logo','Logo','image')]},
 {g:'Menu',f:[t('menu','Liens du menu','list',{item:'label',f:L}),t('cta','Texte du bouton'),t('ctaUrl','Lien du bouton','link')]},
 {g:'Coordonnées',f:[t('email','Email affiché'),t('phone','Téléphone'),t('msgLabel','Lien vers le formulaire'),t('footBtn','Bouton du pied de page'),t('footBtnUrl','Lien de ce bouton','link')]},
 {g:'Newsletter',f:[t('nlText','Texte'),t('nlLabel','Libellé du champ'),t('nlCheck','Texte de la case à cocher'),t('nlBtn','Bouton'),t('nlThanks','Message de remerciement')]},
 {g:'Pied de page',f:[t('footMenu','Colonne Menu','list',{item:'label',f:L}),t('socials','Réseaux sociaux','list',{item:'label',f:L}),t('legal','Liens légaux','list',{item:'label',f:L}),t('tagTitle','Phrase d’accroche'),t('tagText','Texte','textarea'),t('copyright','Copyright'),t('creditText','Mention'),t('creditName','Créateur du site'),t('creditUrl','Lien du créateur')]}
];
module.exports={S,SITE};
