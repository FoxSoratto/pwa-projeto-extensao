const { createApp } = Vue;

createApp({
    data() {
        return {
            contador: 0,
            menuAberto: false,
            doacoes: 0,
            itens: [
                { id: 1, nome: 'Cestas básicas', prioridade: 'alta', ok: false },
                { id: 2, nome: 'Material escolar', prioridade: 'média', ok: false },
                { id: 3, nome: 'Roupas infantis', prioridade: 'média', ok: false }
            ],
            form: { nome: '', turma: '' },
            inscritos: [],
            produtos: [
                { id: 1, nome: 'Caderno', preco: 15.00 },
                { id: 2, nome: 'Apontador', preco: 1.20 },
                { id: 3, nome: 'Estojo', preco: 8.50 }
            ],
            carrinho: [],

        };
    },
    methods: {
        adicionarInscrito() {
            if (!this.form.nome || !this.form.turma) return;
            this.inscritos.push({ nome: this.form.nome, turma: this.form.turma });
            this.form.nome = '';
            this.form.turma = '';
        },
        removerInscrito(idx) {
            this.inscritos.splice(idx, 1);
        },
        adicionarCarrinho(p) { this.carrinho.push(p); },
        removerCarrinho(idx) { this.carrinho.splice(idx, 1); }
    }
}).mount('#app');