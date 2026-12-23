/* V6 customer references: original, unmodified colour assets from the public RxLogix homepage.
   Workbook HOM-08 requires current permission and expiry. These are contest-preview
   references only. Setting SITE_ORIGIN for release suppresses unapproved entries.
   A client-authorized reviewer must record approval and expiry before publishing. */
const base='https://rxlogix.com/wp-content/uploads/2025/11/';
const data=[
 ['Nobelpharma','client_nobel.png'],
 ['Organon','client_organon.png'],
 ['ProPharma Group','client_propharmavo.png'],
 ['Alexion','client-1-3.png'],
 ['Aptevo Therapeutics','client-1-5.png'],
 ['Jazz Pharmaceuticals','client-1-8.png'],
 ['Johnson & Johnson','client-1-15.png'],
 ['Incyte','client_incyte.png'],
 ['Moderna','client_moderna.png']
];
export const customerLogos=data.map(([name,file])=>({
 name,file,source:base+file,sourcePage:'https://rxlogix.com/',
 status:'public-source-preview',reviewer:null,approvedUntil:null
}));
export function visibleCustomerLogos(release=false,now=new Date()){
 return customerLogos.filter(item=>!release||(
  item.status==='approved'&&Boolean(item.reviewer)&&
  item.approvedUntil&&new Date(item.approvedUntil+'T23:59:59Z')>=now
 ));
}
