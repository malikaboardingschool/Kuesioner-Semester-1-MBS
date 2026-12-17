// Daftar santri per kelas. Ubah di sini bila ada santri baru/pindah kelas.
// Kunci (nama kelas) harus sama persis dengan pilihan kelas di formulir.
window.DATA_SANTRI = {
    "VII A PUTRA": [
        "Athariz Chalief Saputra", "Ahmad Khomaini", "Al Athar Ghaizan Nobel", "Alzabar Akbar", "Arya Devano",
        "Abyan Dzaky Hafizh Kurniawan", "Fadil Syafif Nugroho Sukri", "Fakhri Muhammad Mumtaz", "I Komang Raditiya Novian Pradana Putra", "Ibad Najwan",
        "Ibni Shidqie Al Mumtazhar", "Kenzie Dastan Shalahuddin Zan", "Khaerul A'Zam Ismail", "Khairiy Rezki Adhinata", "Lionel Pratama Nugroho",
        "Mahfidz Ardiansyah", "Mohamad Akromul Azam", "Mohammad Ezra Rafiandhika", "Muhammad Akhtar Al Hisyam", "Muhammad Al Fatih",
        "Muhammad Fatir Albahri", "Muhammad Naufal Rizki", "Muhammad Syamil At Tsauri", "Nauval Abdul Rasyid", "Pranatantra Fachrie",
        "Rajata Ibnu Faqih", "Reygi Antajun Hikaru", "Rifqi Irfan Hamizan", "Umar Al Jailaani", "Yossa Dzulfi Andrean",
        "Zahran Sahil", "Rizky Setyo Nugroho", "Teuku Rizqi Mutha", "Muhammad Haikal Hidayatullah"
    ],
    "VII B PUTRA": [
        "Abidzar Nuha Wafi", "Ach. Raihan Faiz As-Sudaisyi", "Ahmad Nazmu Durori", "Akbar Nurfatah Arsadi", "Akhdan Athaya Putra Zulfikar",
        "Al Barra Ananta Putra", "Annabighoh Syabanu Gunawan", "Arrais Mahardika Rusli", "Athaya Kaysan Hakim", "Aufa Gilang Pratama",
        "Bilal Abdul Aslam", "Brilliant Alziddan Mustofa", "Denny Maulana Yusuf", "Fathir Muhammad Fadhilah", "Haikal Ahfwan",
        "Harry Harsya Shiddiq", "Ifan Sofyan", "Kenzie Adelio Tristan", "Khairul Walif", "Luthfirrahman Nafis Hananto",
        "Muhammad Al-Gaza Putra Dewian", "Muhammad Arafa Ekiyano Febrian", "Muhammad Dilfa Fattan", "Muhammad Fahriansyah", "Muhammad Fathan Toriq",
        "Muhammad Haikal Al Faisya", "Muhammad Najetullah", "Muhammad Raditya Fauzan", "Muhammad Waldan", "Rayhan Faiz Abdillah Hadiyanto",
        "Sultan Fatih Setiawan", "Zhafran Tata Hidayat", "Muhammad Ali Shahib Aidid", "Fathin Aufa Arzaqi"
    ],
    "VII A PUTRI": [
        "Adara Riyanti", "Aghniya Musamma Harahap", "Ahla Amny Maulidya", "Alivia Zahratukanza", "Ameera Syahida Ajie",
        "Asyifa Mahira Lubis", "Bilqis Ghaisani Ahza", "Callysta Lareina Nabiha", "Cordelia Krisna Widyantary", "Deyanna Abigail Baligha Zephania",
        "Filzah Ghaisani Fikriyah", "Indhieswara Maharani", "Kanaya Athallah Dzakiyyah", "Kawa'iba Puti Firmansyah", "Keisha Sahila Az Zahra",
        "Yukqiu Natasha Ardi", "Khansa Ghina Rachmani", "Mehira Mehrnaz Multazam", "Nadiya Fajria Salsabila", "Novilly Azwan",
        "Putri Mutia Rahmi", "Queenisa Yumna Zahirah", "Rita Madinatul Arofah", "Saffanah Saafia Zahirah", "Shelby Sinar Islamadina",
        "Shira Rizkia Adara", "Siti Shofa Aulia Rahman", "Syifa Anindya", "Talita Himayatul Kamilah", "Talita Khansa Saputra",
        "Zivana Lay", "Fathya Caliana", "Tsamarah Arissa Qaireen"
    ],
    "VII B PUTRI": [
        "Aira Fitriani Azzahra", "Aisyah Fahira Husna", "Alya Zahra Nabila", "Ameera Isnain Setiadi", "Aulia Zahra Ibrahim",
        "Azizahtun Nazwa", "Ghina Bilqis Shabreen", "Hafizhah Alimah", "Haninda Aulia Dayana", "Hilma Arifa Aulia Rosid",
        "Jihan Amira Karim", "Keyla Khanza Ramadhani", "Kinara Rahmadania", "Nafisa Al Mahira", "Nailatisya Aquina Salsabilla",
        "Nilam Maulina Anggraini", "R A Najeela Putri Widiarsa", "Rhaqueena Aleameccha Alingga", "Salsabila Zovanka", "Shakila Aulia Sakhiy",
        "Shifa Mumtazah", "Siti Alifia Zahra", "Siti Zahwa Naura Auni", "Siti Ziarra Nur Al-jaelani", "Syafa Savira",
        "Syakilah Putri Oktavia", "Syakirah Rizqia Ramadani", "Tiara Izzatunnisa", "Tuhfatun Najwa", "Vinca Fitranavira Putri",
        "Zhafira Nur Azzahra", "Muthiah Lathifah Azzahra", "Avikah Rosafitri"
    ],
    "10 Putra": [
        "Adhwa Arsya Gatfan", "Afa Zaidan Putra Tamba", "Ahmad Rafli Dhani Muzakki", "Akmal Ihsan Huwaidi", "Albisna Zinata Ababil",
        "Asyraf Fairuz Mumtaz", "Attiq Muzaki Ibrahim", "Bayanaca Qotthon Elbarca", "Bazyli Rafif Azka", "Charli Andestian",
        "Danendra Apta Kayana", "Dhafinzha Muhammad Fakhri", "Fasabbi Haqieqie Pramada Rozak", "Irsyad Haitami Fajrin", "Mochammad Alfath Dhafin",
        "Muhamad Rafka Alvaro", "Muhammad Adil Shidqi", "Muhammad Agla Alfathur Rahman", "Muhammad Ammar Muzakki", "Muhammad Azmal Baihaqi Kayzen",
        "Muhammad Azmi", "Muhammad Fahri Alfarizi", "Muhammad Fahri Rosadi", "Muhammad Suryo Nugra Putra Anwar", "Nawwaf Bilza Pakpahan",
        "Raditya Bustanul Tamam", "Raihan Ramadhan", "Salim Al Habsyi", "Sayyid Aqil Sakhiy Wahyudi", "Yudha Pratama Nurwicaksana Nasution"
    ],
    "10 Putri": [
        "Alfina Dhiya Ulhaq", "Amelinda Nur Febriana", "Amira Azzarine", "Anjeli Ghenia Asmedi", "Aulia Zahra Nur Sakinah",
        "Callysta Zhahira", "Cinta Vinesya", "Citra Aulia Saputra", "Egidhea Sakha Gendis", "Faiha Ulayya",
        "Kanaya Azzalea Maulida", "Kayla Putri Az Zahra", "Kesya Anastasya Putri", "Kesya Hana Alzena", "Khansa Avicenna",
        "Maia Dina Islamiy Shobariah", "Najwa Althafunisa", "Nasya Adya Mustafidah", "Raihana Radwa Fahira", "Ratu Syahlina Samlawi",
        "Siti Aulia Rahma", "Syifa Az Zahra", "Tia Anggrianti", "Ussy Elsinasari", "Vicky Fadilah Lutfiyana",
        "Virly Evelyn Dean Zahra", "Wildatul Hasanah", "Yolanda Febriani", "Yuha Rizqiyatul Muyassaroh", "Zahiratul Aisyi",
        "Zulfa Nurul Fauziah"
    ]
};
