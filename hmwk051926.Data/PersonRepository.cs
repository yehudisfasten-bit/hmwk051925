using Microsoft.EntityFrameworkCore;
using System;
using System.Collections.Generic;
using System.Linq;
using System.Text;
using System.Threading.Tasks;

namespace hmwk051926.Data
{
    public class PersonRepository
    {
        private readonly string _connectionString;
        public PersonRepository(string connectionString) 
        {
            _connectionString = connectionString;
        }
        public void Add(Person person)
        {
            using var context = new PeopleDataContext(_connectionString);
            context.People.Add(person);
            context.SaveChanges();
        }
        public List<PersonWithCarCount> GetPeopleWithCarAmounts()
        {
            using var context = new PeopleDataContext(_connectionString);
            var people = context.People.Select(p => new PersonWithCarCount { Id = p.Id, FirstName = p.FirstName, LastName = p.LastName, Age = p.Age, CarCount = p.Cars.Count() }).ToList();
            return people;
        }

        public Person Get(int id) {
            using var context = new PeopleDataContext(_connectionString);
            var person = context.People.FirstOrDefault(p => p.Id == id);
            return person;
        }
        public void AddCar(Car car)
        {
            using var context = new PeopleDataContext(_connectionString);
            context.Cars.Add(car);
            context.SaveChanges();
        }
        public List<Car> GetCarsForPerson(int id) 
        {
            using var context = new PeopleDataContext(_connectionString);
            return context.Cars.Where(c => c.PersonId == id).ToList();
        }
        public void DeleteCars(int id)
        {
            using var context = new PeopleDataContext(_connectionString);
            context.Cars.Where(c => c.PersonId == id).ExecuteDelete();
        }
    }
}
