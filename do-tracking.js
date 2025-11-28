Vue.component('do-tracking', {
    template: '#tpl-do-tracking',
    data() {
        return {
            query: '',
            dos: [
                { nomor: 'DO2025-001', nim:'12345678', nama:'Andi', ekspedisi:'JNE Regular', tanggal:'2025-08-25', total:150000 }
            ],
            showAdd: false,
            newDO: {nim:'', nama:'', ekspedisi:'JNE Regular', paket:'', tanggal:'', total:0},
            paketList: [
                { kode:'PKT001', nama:'Paket Dasar', harga:100000 },
                { kode:'PKT002', nama:'Paket Lengkap', harga:150000 }
            ]
        };
    },
    computed: {
        filteredDos() {
            if (!this.query) return this.dos;
            const q = this.query.toLowerCase();
            return this.dos.filter(d => d.nomor.toLowerCase().includes(q) || (d.nim && d.nim.toLowerCase().includes(q)));
        }
    },
    methods: {
        doSearch() {},
        clearSearch(){ this.query=''; },
        openAddDO(){ this.showAdd = true; },
        onPaketChange() {
            const p = this.paketList.find(x=>x.kode===this.newDO.paket);
            if (p) this.newDO.total = p.harga;
        },
        formatCurrency(v){ return Number(v).toLocaleString('id-ID'); },
        addDO(){
            // generate nomor DO
            const year = new Date().getFullYear();
            const seq = String(this.dos.length + 1).padStart(3,'0');
            this.newDO.nomor = `DO${year}-${seq}`;
            // format date
            const dt = this.newDO.tanggal || new Date().toISOString().slice(0,10);
            this.newDO.tanggal = dt;
            this.dos.push(JSON.parse(JSON.stringify(this.newDO)));
            this.showAdd = false;
            this.newDO = {nim:'', nama:'', ekspedisi:'JNE Regular', paket:'', tanggal:'', total:0};
        }
    }
});