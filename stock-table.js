Vue.component('ba-stock-table', {
    template: '#tpl-stock-table',
    data() {
        return {
            stok: [],
            filterUpbjj: '',
            filterKategori: '',
            specialFilter: '',
            sortKey: '',
            sortAsc: true,
            showModal: false,
            editMode: false,
            form: {
                kode:'', judul:'', kategori:'', upbjj:'',
                lokasiRak:'', harga:0, qty:0, safety:0, catatanHTML:''
            }
        };
    },

    async created() {
        try {
            const data = await ApiService.loadData();
            this.stok = data.stok || [];
        } catch (e) {
            console.error('Gagal load data', e);
            this.stok = [];
        }

        this.$watch('filterUpbjj', () => {
            this.filterKategori = '';
        });

        this.$watch('specialFilter', (v) => {
            console.log('specialFilter berubah:', v);
        });
    },

    computed: {
        upbjjList() {
            return [...new Set(this.stok.map(s => s.upbjj))];
        },
        kategoriList() {
            return [
                ...new Set(
                    this.stok
                      .filter(s => !this.filterUpbjj || s.upbjj === this.filterUpbjj)
                      .map(s => s.kategori)
                )
            ];
        },
        filteredSortedData() {
            let result = [...this.stok];

            if (this.filterUpbjj)
                result = result.filter(s => s.upbjj === this.filterUpbjj);

            if (this.filterKategori)
                result = result.filter(s => s.kategori === this.filterKategori);

            if (this.specialFilter === 'belowSafety')
                result = result.filter(s => s.qty < s.safety);

            if (this.specialFilter === 'zero')
                result = result.filter(s => s.qty === 0);

            if (this.sortKey) {
                result.sort((a, b) => {
                    const A = a[this.sortKey];
                    const B = b[this.sortKey];
                    if (A === B) return 0;
                    return this.sortAsc ? (A > B ? 1 : -1) : (A < B ? 1 : -1);
                });
            }
            return result;
        }
    },

    methods: {
        resetFilter() {
            this.filterUpbjj = '';
            this.filterKategori = '';
            this.specialFilter = '';
        },
        sortBy(key) {
            if (this.sortKey === key) this.sortAsc = !this.sortAsc;
            else { this.sortKey = key; this.sortAsc = true; }
        },
        formatCurrency(v) {
            return Number(v).toLocaleString('id-ID');
        },
        showPreview(item) {
            alert(item.catatanHTML || 'Tidak ada catatan');
        },

        openEdit(item) {
            this.editMode = true;
            this.form = JSON.parse(JSON.stringify(item));
            this.showModal = true;
        },

        closeModal() {
            this.showModal = false;
            this.editMode = false;
            this.form = {
                kode:'', judul:'', kategori:'', upbjj:'',
                lokasiRak:'', harga:0, qty:0, safety:0, catatanHTML:''
            };
        },

        saveForm() {
            if (!this.form.kode || !this.form.judul) {
                alert('Kode dan Judul wajib');
                return;
            }

            if (this.editMode) {
                const idx = this.stok.findIndex(s => s.kode === this.form.kode);
                if (idx >= 0)
                    this.$set(this.stok, idx, JSON.parse(JSON.stringify(this.form)));
            } else {
                this.stok.push(JSON.parse(JSON.stringify(this.form)));
            }

            this.closeModal();
        },

        confirmDelete(item) {
            if (confirm('Hapus data ' + item.kode + ' ?')) {
                this.stok = this.stok.filter(s => s.kode !== item.kode);
            }
        }
    }
});