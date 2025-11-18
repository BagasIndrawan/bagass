
        //  Ini buat jalanin script setelah halaman web selesai dimuat. Jadi kode baru aktif waktu semua elemen HTML udah siap.
        document.addEventListener('DOMContentLoaded', function() {
            
            //  display nunjuk ke input kalkulator tempat angka muncul.statusImage buat gambar status (normal/sukses/error).buttons ngambil semua tombol kalkulator berdasarkan class .btn-calc.
            const display = document.getElementById('display');
            const statusImage = document.getElementById('statusImage');
            const buttons = document.querySelectorAll('.btn-calc');

            //  Ini link gambar yang mau ditampilkan sesuai kondisi. Normal = tampilan awal, Success = kalau hasil bener, Error = kalau salah input. 
            const imgNormal = 'https://placehold.co/400x100/374151/E5E7EB?text=Kalkulator';
            const imgSuccess = 'https://placehold.co/400x100/16A34A/FFFFFF?text=Sukses!';
            const imgError = 'https://placehold.co/400x100/DC2626/FFFFFF?text=Error!';

            /**
              Fungsi buat ganti gambar status sesuai kondisi, misal "success" atau "error".
             */
            function changeImage(state) {
                if (state === 'success') {
                    statusImage.src = imgSuccess;
                    statusImage.alt = "Perhitungan Sukses";
                } else if (state === 'error') {
                    statusImage.src = imgError;
                    statusImage.alt = "Error Perhitungan";
                } else {
                    //  Ini ngeset gambar balik ke normal dan ngasih teks alternatif gambar. 
                    statusImage.src = imgNormal;
                    statusImage.alt = "Status Kalkulator";
                }
            }

            /**
              Fungsinya buat ngapus semua isi di layar kalkulator (reset).
             */
            function clearDisplay() {
                display.value = '';
                changeImage('normal'); // Memanggil function untuk merubah gambar
            }

            /**
              Ini ngapus satu karakter terakhir di display, kayak tombol backspace.
             */
            function deleteLastChar() {
                display.value = display.value.slice(0, -1);
            }

            /**
              Nambahin angka atau simbol ke layar ketika tombol ditekan.
             */
            function appendToDisplay(value) {
                display.value += value;
            }

            /**
              Ini bagian yang ngitung hasil dari inputan user.
             */
            function calculateResult() {
                //  Kalau layarnya kosong tapi user pencet '=', dianggap error. Biar gak crash.
                if (display.value === '') {
                    changeImage('error');
                    display.value = 'Kosong!';
                    //  Nunggu 1,5 detik terus layarnya otomatis clear.
                    setTimeout(clearDisplay, 1500);
                    return;
                }

                try {
                    //  eval ngejalanin string sebagai ekspresi matematika. Ini yang ngitung core hitungannya.
                    let result = eval(display.value
                        .replace(/%/g, '/100') //  Biar tanda persen berubah jadi pembagian 100. Contoh: 50% jadi 50/100.
                    ); 
                    
                    //  Cek hasilnya angka valid atau bukan. Kalau bukan, dianggap error.
                    if (isFinite(result)) {
                        display.value = result;
                        changeImage('success'); //  Kalau hasil valid, ganti gambar ke "Sukses".
                    } else {
                        throw new Error("Hasil tidak valid");
                    }

                } catch (error) {
                    console.error("Error kalkulasi:", error);
                    display.value = 'Error';
                    changeImage('error'); //  Kalau hasil ga valid, ganti gambar ke "Error".
                    setTimeout(clearDisplay, 1500);
                }
            }


            //  Ngeloop semua tombol biar bisa dikasih event listener klik.
            buttons.forEach(button => {
                button.addEventListener('click', () => {
                    const value = button.getAttribute('data-value');

                    //  Ngecek tombol apa yang ditekan berdasarkan datavalue.
                    switch(value) {
                        case 'C':
                            //  Kalau tombol C dipencet, layar langsung dibersihkan.
                            clearDisplay();
                            break;
                        case 'DEL':
                            //  Kalau tombol DEL dipencet, hapus 1 karakter terakhir.
                            deleteLastChar();
                            break;
                        case '=':
                            //  Kalau tombol '=' dipencet, langsung hitung hasilnya.
                            calculateResult();
                            break;
                        default:
                            //  Kalau status sebelumnya sukses atau error, habis tekan tombol lain display balik normal biar ga numpuk.
                            if (statusImage.src === imgSuccess || statusImage.src === imgError) {
                                clearDisplay();
                            }
                            appendToDisplay(value);
                            break;
                    }
                });
            });

            //  Biar kalkulator bisa dipakai lewat keyboard juga, bukan cuma klik.
            document.addEventListener('keydown', (e) => {
                const key = e.key;

                if (key >= '0' && key <= '9' || key === '.' || key === '+' || key === '-' || key === '*' || key === '/' || key === '%') {
                    if (statusImage.src === imgSuccess || statusImage.src === imgError) {
                        clearDisplay();
                    }
                    appendToDisplay(key);
                    e.preventDefault();
                } else if (key === 'Enter' || key === '=') {
                    calculateResult();
                    e.preventDefault();
                } else if (key === 'Backspace') {
                    deleteLastChar();
                    e.preventDefault();
                } else if (key === 'Escape' || key.toLowerCase() === 'c') {
                    clearDisplay();
                    e.preventDefault();
                }
            });

        });
    