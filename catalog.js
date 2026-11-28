// קטלוג העוגות של הודיה - קובץ ניהול קטגוריות ותמונות
// כדי להוסיף תמונה לקטגוריה: העתיקו שורה מתוך items והדביקו מתחתיה עם שם התמונה החדש.

const CAKES_CATALOG = [
    {
        id: "bento",
        title: "עוגת בנטו",
        coverImage: "cakes/bento.jpg",
        dimensions: "קוטר 10 ס\"מ | גובה 6 ס\"מ",
        guests: "2",
        type: "standard",
        items: [
            { id: "בנטו דגם 1", name: "בנטו פרחים עדין", image: "cakes/bento1.jpg" },
            { id: "בנטו דגם 2", name: "בנטו בשילוב דף סוכר", image: "cakes/bento2.jpg" },
            { id: "בנטו דגם 3", name: "בנטו כדור", image: "cakes/bento3.jpg" },
	    { id: "בנטו דגם 4", name: "בנטו קלאסי לבן", image: "cakes/bento4.jpg" },
            { id: "בנטו דגם 5", name: "בנטו כיתוב קלאסי", image: "cakes/bento5.jpg" },
	    { id: "בנטו דגם 6", name: "בנטו בצבעים", image: "cakes/bento6.jpg" },
            { id: "בנטו דגם 7", name: "בנטו מספרים", image: "cakes/bento7.jpg" }
        ]
    },
    {
        id: "bento-heart",
        title: "עוגת בנטו לב",
        coverImage: "cakes/bento-heart.jpg",
        dimensions: "קוטר 10 ס\"מ | גובה 6 ס\"מ",
        guests: "2",
        type: "standard",
        items: [
            { id: "בנטו לב דגם 1", name: "בנטו לב וינטג'", image: "cakes/bento-heart1.jpg" },
            { id: "בנטו לב דגם 2", name: "בנטו לב אדום", image: "cakes/bento-heart2.jpg" }
        ]
    },
    {
        id: "bento-box",
        title: "מארז בנטו + 6 קאפקייקס",
        coverImage: "cakes/bento-box.jpg",
        dimensions: "קוטר 10 ס\"מ, גובה 6 ס\"מ",
        guestsText: "עוגת בנטו + 6 קאפקייקס",
        type: "standard",
        items: [
            { id: "מארז בנטו 1", name: "מארז חגיגי ורוד", image: "cakes/bento-box1.jpg" },
            { id: "מארז בנטו 2", name: "מארז שוקולד וזהב", image: "cakes/bento-box2.jpg" }
        ]
    },
    {
        id: "mini",
        title: "עוגת מיני",
        coverImage: "cakes/mini.jpg",
        dimensions: "קוטר 12 ס\"מ | גובה 10 ס\"מ",
        guests: "8-10",
        type: "standard",
        items: [
            { id: "מיני דגם 1", name: "מיני זילוף כתר", image: "cakes/mini1.jpg" },
            { id: "מיני דגם 2", name: "מיני מקרונים", image: "cakes/mini2.jpg" }
        ]
    },
    {
        id: "mini-heart",
        title: "עוגת מיני לב",
        coverImage: "cakes/mini-heart.jpg",
        dimensions: "קוטר 12 ס\"מ | גובה 10 ס\"מ",
        guests: "8-10",
        type: "standard",
        items: [
            { id: "מיני לב דגם 1", name: "מיני לב פנינים", image: "cakes/mini-heart1.jpg" }
        ]
    },
    {
        id: "designed-20",
        title: "עוגה מעוצבת",
        coverImage: "cakes/designed.jpg",
        dimensions: "קוטר 20 ס\"מ",
        guests: "18-20",
        type: "standard",
        items: [
            { id: "מעוצבת דגם 1", name: "מעוצבת פרחים ושוקולד", image: "cakes/designed1.jpg" },
            { id: "מעוצבת דגם 2", name: "מעוצבת קומותיים/גבוהה", image: "cakes/designed2.jpg" }
        ]
    },
    {
        id: "designed-heart-20",
        title: "עוגה מעוצבת לב",
        coverImage: "cakes/designed-heart.jpg",
        dimensions: "קוטר 20 ס\"מ",
        guests: "18-20",
        type: "standard",
        items: [
            { id: "מעוצבת לב 1", name: "מעוצבת לב מלכותית", image: "cakes/designed-heart1.jpg" }
        ]
    },
    {
        id: "gan-a4",
        title: "עוגת גן A4",
        coverImage: "cakes/gan-a4.jpg",
        dimensions: "גודל A4",
	guests: "20-24",
        guestsText: "כולל דף סוכר ועיצוב אישי",
        type: "standard",
        items: [
            { id: "עוגת גן A4 דגם 1", name: "עוגת גן דף סוכר", image: "cakes/gan-a4-1.jpg" }
        ]
    },
    {
        id: "gan-a3",
        title: "עוגת גן A3",
        coverImage: "cakes/gan-a3.jpg",
        dimensions: "גודל A3",
	guests: "25-30",
        guestsText: "כולל דף סוכר ועיצוב אישי",
        type: "standard",
        items: [
            { id: "עוגת גן A3 דגם 1", name: "עוגת גן גדולה A3", image: "cakes/gan-a3-1.jpg" }
        ]
    },
    {
        id: "shortbread",
        title: "בצק פריך",
        coverImage: "cakes/shortbread.jpg",
        dimensions: "אות / מספר / צורה",
        guestsText: "בהתאמה אישית",
        type: "shortbread",
        items: [
            { id: "בצק פריך ספרות", name: "בצק פריך ספרות", image: "cakes/shortbread1.jpg" },
            { id: "בצק פריך לב", name: "בצק פריך צורת לב", image: "cakes/shortbread2.jpg" }
        ]
    },
    {
        id: "mousse",
        title: "עוגת מוס",
        coverImage: "cakes/mousse.jpg",
        dimensions: "קוטר 20 ס\"מ",
        guestsText: "מגוון טעמים לבחירה",
        type: "standard",
        items: [
            { id: "מוס פררו", name: "מוס פררו רושה", image: "cakes/mousse1.jpg" },
            { id: "מוס קינדר", name: "מוס קינדר בואנו", image: "cakes/mousse2.jpg" }
        ]
    },
    {
        id: "custom",
        title: "אחר / מלל חופשי",
        coverImage: "cakes/custom.jpg",
        dimensions: "לפי בקשת הלקוח",
        guestsText: "הקלידו פירוט חופשי",
        type: "custom",
        items: []
    }
];
