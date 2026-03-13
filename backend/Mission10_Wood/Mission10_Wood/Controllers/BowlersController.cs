using Mission10_Wood.Data;
using Microsoft.AspNetCore.Http;
using Microsoft.AspNetCore.Mvc;
using Microsoft.EntityFrameworkCore;

namespace Mission10_Wood.Controllers
{
    [Route("api/[controller]")] // access at /api/bowlers
    [ApiController]
    public class BowlersController : ControllerBase
    {
        private BowlingLeagueContext _bowlerContext; // create a variable to hold the database context
        public BowlersController(BowlingLeagueContext bowlerContext) 
        {
            _bowlerContext = bowlerContext; // assign the database context to the variable in the constructor
        }
        [HttpGet] // GET method to return all bowlers on the Marlins and Sharks teams
        public IEnumerable<object> Get()
        {
            var bowlerList = _bowlerContext.Bowlers
                .Include(b => b.Team) // include the team table so we can access TeamName
                .Where(b => b.Team != null && (b.Team.TeamName == "Marlins" || b.Team.TeamName == "Sharks"))
                .Select(b => new
                {
                    BowlerId = b.BowlerId,
                    BowlerFirstName = b.BowlerFirstName,
                    BowlerMiddleInit = b.BowlerMiddleInit,
                    BowlerLastName = b.BowlerLastName,
                    TeamName = b.Team.TeamName,
                    BowlerAddress = b.BowlerAddress,
                    BowlerCity = b.BowlerCity,
                    BowlerState = b.BowlerState,
                    BowlerZip = b.BowlerZip,
                    BowlerPhoneNumber = b.BowlerPhoneNumber
                })
                .ToList();
                
            return bowlerList;
        }
    }
}
