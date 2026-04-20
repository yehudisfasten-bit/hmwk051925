using hmwk051926.Data;
using Microsoft.AspNetCore.Http;
using Microsoft.AspNetCore.Mvc;
using Microsoft.Extensions.Configuration;
using System;
using System.Collections.Generic;
using System.Linq;
using System.Security.Cryptography.Xml;
using System.Text.Json.Serialization;
using System.Threading.Tasks;

namespace hmwk051926.Web.Controllers
{
    [Route("api/[controller]")]
    [ApiController]
    public class PeopleController : ControllerBase
    {
        private string _connectionString;

        public PeopleController(IConfiguration configuration)
        {
            _connectionString = configuration.GetConnectionString("ConStr");
        }
        [HttpPost]
        [Route("add")]
        public void Add(Person person)
        {
            var repo = new PersonRepository(_connectionString);
            repo.Add(person);
        }

        [Route("getall")]
        public List<PersonWithCarCount> GetAll() {
            var repo = new PersonRepository(_connectionString);
            return repo.GetPeopleWithCarAmounts();
        }

        [Route("get")]
        public Person GetPerson(int id)
        {
            var repo = new PersonRepository(_connectionString);
            return repo.Get(id);
        }
        [HttpPost]
        [Route("addCar")]
        public void AddCar(AddCarViewModel cm)
        {
            var c = new Car
            {
                Make = cm.Car.Make,
                Model = cm.Car.Model,
                Year = cm.Car.Year,
                PersonId = cm.Id
            };
            var repo = new PersonRepository(_connectionString);
            repo.AddCar(c);
        }
        [Route("getCars")]
        public List<Car> Cars(int id)
        {
            var repo = new PersonRepository(_connectionString);
            return repo.GetCarsForPerson(id);
        }

        [Route("deleteAllCars")]
        [HttpPost]
        public void Delete(DeleteViewModel dvm)
        {
            var repo = new PersonRepository(_connectionString);
            repo.DeleteCars(dvm.Id);
        }
    }
}
