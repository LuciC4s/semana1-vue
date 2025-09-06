
var app = new Vue({
    el: '#app',
    data: { message: '¡Hola Vue!' }
})

var app2 = new Vue({
    el: '#app-2',
    data: { message: 'Cargaste esta página el ' + new Date().toLocaleString() }
})


var app3 = new Vue({
    el: '#app-3',
    data: { seen: true }
})

var app4 = new Vue({
    el: '#app-4',
    data: {
        todos: [
            { text: 'Aprender JavaScript' },
            { text: 'Aprender Vue' },
            { text: 'Crear algo increíble' }
        ]
    }
})

var originalMsg = '¡Hola Vue!'
var app5 = new Vue({
    el: '#app-5',
    data: { message: originalMsg },
    methods: {
        reverseMessage() {
            this.message = this.message.split('').reverse().join('')
        },
        reset() {
            this.message = originalMsg
        }
    }
})

var app6 = new Vue({
    el: '#app-6',
    data: { message: 'Escribe para ver el binding en vivo' }
})

Vue.component('todo-item', {
    props: ['todo'],
    template: `
    <li class="list-group-item d-flex justify-content-between align-items-center">
      {{ todo.text }}
      <span class="badge bg-success rounded-pill">✔</span>
    </li>
  `
})

var app7 = new Vue({
    el: '#app-7',
    data: {
        groceryList: [
            { id: 0, text: 'Vegetales' },
            { id: 1, text: 'Queso' },
            { id: 2, text: 'Cualquier otra cosa que se supone que los humanos coman' }
        ]
    }
})

var app8 = new Vue({
    el: '#app-8',
    data: {
        rawHtml: '<strong class="text-danger">Esto debería ser rojo.</strong>'
    }
});

var app10 = new Vue({
    el: '#app-10',
    data: { url: 'https://umg.edu.gt/miumg/' }
})

var app12 = new Vue({
    el: '#app-12',
    data: {
        email: '',
        submitted: false
    },
    methods: {
        onSubmit() {
            this.submitted = true
        }
    }
})

var app13 = new Vue({
    el: '#app-13',
    data: {
        url: 'https://umg.edu.gt/miumg/',
        clicks: 0
    },
    methods: {
        doSomething() {
            this.clicks++
        }
    }
})



var app16 = new Vue({
    el: '#app-16',
    data: {
        firstName: 'Foo',
        lastName: 'Bar',
        fullName: 'Foo Bar'
    },
    watch: {
        firstName(val) { this.fullName = val + ' ' + this.lastName },
        lastName(val) { this.fullName = this.firstName + ' ' + val }
    }
})


var app17 = new Vue({
    el: '#app-17',
    data: {
        firstName: 'Foo',
        lastName: 'Bar'
    },
    computed: {
        fullName() {
            return this.firstName + ' ' + this.lastName
        }
    }
})


var app18 = new Vue({
    el: '#app-18',
    data: {
        firstName: 'Ada',
        lastName: 'Lovelace'
    },
    computed: {
        fullName: {
            get() {
                return `${this.firstName} ${this.lastName}`.trim()
            },
            set(newValue) {
                const parts = newValue.split(' ').filter(Boolean)
                this.firstName = parts.shift() || ''
                this.lastName = parts.join(' ')
            }
        }
    }
})


function debounce(fn, delay) {
    let t
    return function (...args) {
        const ctx = this
        clearTimeout(t)
        t = setTimeout(() => fn.apply(ctx, args), delay)
    }
}

var app19 = new Vue({
    el: '#app-19',
    data: {
        question: '',
        answer: 'No puedo darte una respuesta hasta que hagas una pregunta!',
    },
    computed: {
        answerClass() {
            // estiliza la respuesta
            if (this.answer.startsWith('Sí')) return 'alert-success'
            if (this.answer.startsWith('No')) return 'alert-danger'
            if (this.answer.startsWith('Tal')) return 'alert-warning'
            return 'alert-secondary'
        }
    },
    watch: {
        question(newQ) {
            this.answer = 'Esperando a que dejes de escribir...'
            this.debouncedGetAnswer()
        }
    },
    created() {
        this.debouncedGetAnswer = debounce(this.getAnswer, 500)
    },
    methods: {
        capitalize(s) {
            return s ? s.charAt(0).toUpperCase() + s.slice(1) : s
        },
        async getAnswer() {
            if (!this.question.includes('?')) {
                this.answer = 'Las preguntas suelen contener un signo de interrogación. ;-)'
                return
            }
            this.answer = 'Pensando...'
            try {
                const res = await fetch('https://yesno.wtf/api')
                const data = await res.json()
                const map = { yes: 'Sí', no: 'No', maybe: 'Tal vez' }
                this.answer = this.capitalize(map[data.answer] || data.answer)
            } catch (err) {
                this.answer = '¡Error! No se pudo alcanzar la API. ' + err
            }
        }
    }
})


function heavyWelcome(name, work) {
    let acc = 0;
    for (let i = 0; i < work; i++) {
        acc += (i % 10);
    }
    const who = name && name.trim() ? name.trim() : 'anónimo';
    return `¡Bienvenido/a, ${who}! `;
}


var app20 = new Vue({
    el: '#app-20',
    data: {
        name: '',
        work: 800000,
        tick: 0,
        auto: false,
        _timer: null
    },
    computed: {
        welcomeComputed() {
            console.time('computed:welcome');
            const res = heavyWelcome(this.name, this.work);
            console.timeEnd('computed:welcome');
            return res;
        }
    },
    watch: {
        auto(on) {
            clearInterval(this._timer);
            if (on) this._timer = setInterval(() => { this.tick++; }, 300);
        }
    },
    beforeDestroy() { clearInterval(this._timer); }
});

var app21 = new Vue({
    el: '#app-21',
    data: {
        name: '',
        work: 800000,
        tick: 0,
        auto: false,
        _timer: null
    },
    methods: {
        welcomeMethod() {
            console.time('method:welcome');
            const res = heavyWelcome(this.name, this.work);
            console.timeEnd('method:welcome');
            return res;
        }
    },
    watch: {
        auto(on) {
            clearInterval(this._timer);
            if (on) this._timer = setInterval(() => { this.tick++; }, 300);
        }
    },
    beforeDestroy() { clearInterval(this._timer); }
});
