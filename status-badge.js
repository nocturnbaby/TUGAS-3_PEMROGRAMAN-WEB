Vue.component('status-badge', {
    template: '#tpl-status-badge',
    props: { qty: {type:Number, required:true}, safety: {type:Number, required:true} },
    computed: {
        title() {
            if (this.qty === 0) return 'Stok kosong';
            if (this.qty < this.safety) return 'Stok menipis';
            return 'Stok aman';
        }
    }
});