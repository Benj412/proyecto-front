const app = Vue.createApp({
  data(){
    return{
      n1:null, n2:null, n3:null, asis:null,
      resultado:"",
      nombre:"", correo:"", pass1:"", pass2:""
    }
  },
  methods:{
    validNota(n){ return n>=10 && n<=70 },
    validCorreo(c){ return /^[^@]+@[^@]+\.[a-zA-Z]{2,}$/.test(c) },
    calcular(){
      if(!(this.validNota(this.n1)&&this.validNota(this.n2)&&this.validNota(this.n3))) {
        this.resultado="Datos inválidos";
        return;
      }
      if(this.asis<80){
        this.resultado="Reprobado por asistencia";
        return;
      }
      const prom = this.n1*0.35 + this.n2*0.35 + this.n3*0.30;
      this.resultado = prom>=40 ? "Aprobado (Promedio: "+prom.toFixed(1)+")" : "Reprobado (Promedio: "+prom.toFixed(1)+")";
    },
    registrar(){
      if(this.nombre.length<2 || !this.validCorreo(this.correo) || this.pass1!==this.pass2){
        alert("Complete los campos correctamente");
        return;
      }
      alert("El registro se ha realizado correctamente");
    }
  }
});
app.mount("#app");
