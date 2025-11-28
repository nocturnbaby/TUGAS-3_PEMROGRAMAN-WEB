Vue.component('order-form', {
    template: '#tpl-order-form',
    data() {
        return {
            paket: { kode:'', nama:'', harga:0, konten:'' },
            paketList: []
        };
    },
    methods: {
        addPaket(){
            if(!this.paket.kode || !this.paket.nama) { alert('Kode & Nama paket wajib'); return; }
            this.paketList.push(JSON.parse(JSON.stringify(this.paket)));
            this.paket = { kode:'', nama:'', harga:0, konten:'' };
        },
        formatCurrency(v){ return Number(v).toLocaleString('id-ID'); }
    }
});