
// · Desenvolvedor Júnior - Empresa A (2 anos)
// · Desenvolvedor Front-end - Empresa B (3 anos)

const FullName = 'Vitor R. Ramos'
const Profile = {

   role: 'SABOR Desenvolvedor',
   city: 'Barra Bonita',
   email: 'vitor@vitor.com',
   age: 12,
}
const skills = ["HTML", "CSS", "JS", "REACT WEB", "REACT NATIVE", "NODE", "API REST", "MYSQL"]
const experiences = [
   {
      company: "OTICA VISUAL",
      position: "Desenvolvedor(a) Independente",
      years: 0
   },
   {
      company: "MADA VIAGEM",
      position: "Desenvolvedor(a) Independente",
      years: 0
   }
]
const languages = ["Inglês", "LINGUA PORTUGUESA BR"]
const NomeCargos = () => {

   return (
      <div>
         <h1>{FullName}</h1>

         <p>
            <strong>Cargo:</strong> {Profile.role}
         </p><br />
         <p>
            <strong>Cidade:</strong> {Profile.city}
         </p><br />
         <p>
            <strong>Email:</strong> {Profile.email}
         </p><br />
         <p>
            <strong>Idade:</strong> {Profile.age + 5} anos
         </p><br />

         <br/>
         <div>
            <h2>Habilidades</h2>
            <br />
            <ul>
               {skills.map((skill) => (
                  <li key={skill}> {skill}</li>
               ))}
            </ul>
         </div>


         <br/>
         <div>
            <h2>Experiencias</h2>
            <br />
            <ul>
               {experiences.map((experiences) => (
                  <li key={experiences.company}> {experiences.position} - {experiences.company} - ({experiences.years} anos)</li>
               ))}
            </ul>
         </div>

         <br/>
         <div>
            <h2>Linguas</h2>
            <br />
            <ul>
               {languages.map((language) => (
                  <li key={language}> {language}</li>
               ))}
            </ul>
         </div>
      </div>
   )
}

export default NomeCargos