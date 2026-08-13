
// · Desenvolvedor Júnior - Empresa A (2 anos)
// · Desenvolvedor Front-end - Empresa B (3 anos)

const FullName = 'Paulo Henrique Pereira Lontra'
const Profile = {

   role: 'Desenvolvedor meia bomba',
   city: 'Barra Bonita',
   email: 'paulo@paulo.com',
   age: 14,
}
const skills = ["HTML", "CSS", "JS"]
const experiences = [
   {
      company: "Empresa A",
      position: "Desenvolvedor Júnior",
      years: 2
   },
   {
      company: " Empresa B",
      position: "Desenvolvedor Front-end",
      years: 3
   }
]
const languages = ["Inglês", "Espanhol"]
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