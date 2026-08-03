import { useRef, useState } from "react";
import './UserRegistration.css';

const hobbies = [
	{
		value: "music",
		name: "Music",
	},
	{
		value: "movie",
		name: "Movies",
	},
	{
		value: "plastic-model",
		name: "Plastic Model",
	},
];

const genders = [
	{
		value: "male",
		name: "Male",
	},
	{
		value: "female",
		name: "Female",
	},
	{
		value: "others",
		name: "Others",
	},
];

const department = [
	{
		name: "Accounting",
		value: "accounting",
		job: ["Accountant", "Senior Accountant", "Payroll Officer"]
	},
	{
		name: "IT",
		value: "it",
		job: ["General Staff", "Developer", "System Analyst", "IT Support"]
	},
	{
		name: "SALES",
		value: "sales",
		job: ["Sales Executive", "Account Manager", "Sales Manager"]
	}
]



function UserRegistration() {
	const [form, setForm] = useState({
		username: '',
		firstname: '',
		lastname: '',
		gender: '',
		hobby: [],
		department: '',
		job: ''
	})
	const [selectedJob, setSelectedJob] = useState([]);
	const [showInfo, setShowInfo] = useState(false);

	function submit(event) {
		event.preventDefault();
		setShowInfo(true);
		console.log(showInfo);
	}

	function changeForm(event) {
		const temp = {...form};
		console.log(event.target.value)
		
		if (event.target.name == "hobby") {
			let hobbies = temp.hobby
			const index = hobbies.indexOf(event.target.value)
			if (index > -1) {
				hobbies.splice(index, 1);
			}
			else {
				hobbies.push(event.target.value);
			}
		}
		else if (event.target.name == "department") {
			const found_data = department.find(function(value, index) {
				return value.value == event.target.value;
			})
			setSelectedJob(found_data.job);
			temp.job = "";
		}
		else {
			temp[event.target.name] = event.target.value;
		}
		console.log(temp);
		setForm(temp);
	}

	function reset() {
		setForm({
			username: "",
			firstname: "",
			lastname: "",
			gender: "",
			hobby: [],
			department: "",
			job: ""
		});
		setShowInfo(false);
	}


	return (
		
		<div className="main">
			<div className="title">User Registration</div>
			<hr />
			<form action="">
				<div>
					<div className="line">
						<label className="label" htmlFor="username">Username</label>
						<input type="text" id="username" name="username" value={form.username} onChange={changeForm}/>
					</div>
					<div className="line">
						<label className="label" htmlFor="firstname">Firstname</label>
						<input type="text" id="firstname" name="firstname" value={form.firstname} onChange={changeForm} />
					</div>
					<div className="line">
						<label className="label" htmlFor="lastname">Lastname</label>
						<input type="text" id="lastname" name="lastname" value={form.lastname} onChange={changeForm}/>
					</div>
					<div className="line">
						<label className="label" htmlFor="gender-1">Gender</label>
						<div className="d-flex">
							{genders.map(function(value, index)
							{
								return (
									<div key={'gender-key-'+index}>
										<input id={'gender'+index} name="gender" type="radio" value={value.value} onChange={changeForm}/>
										<label htmlFor={"gender"+index}>{value.name}</label>
									</div>
								)
							})}
						</div>
					</div>
					<div className="line">
						<label className="label" htmlFor="hobby-1">Hobbies</label>
						<div className="d-flex">
							{hobbies.map(function(value, index) 
							{
								return (
									<div key={'hobby-key-'+index}>
										<input id={'hobby'+index} name="hobby" type="checkbox" value={value.value} onChange={changeForm}/>
										<label htmlFor={"hobby"+index}>{value.name}</label>
									</div>
								)
							})}
						</div>
					</div>
					<div className="line">
						<label className="label" htmlFor="department">Department</label>
						<select id="department" name="department" onChange={changeForm}>
							<option value="">-</option>
							{department.map(function(value,index)
							{
								return (
									<option key={'department-key-'+index} value={value.value}>{value.name}</option>
								)
							})}
						</select>
					</div>
					<div className="line">
						<label className="label" htmlFor="job">Job Position</label>
						<select id="job" name="job" value={form.job} onChange={changeForm}>
							<option value=""></option>
							{selectedJob.map(function(value,index)
							{
								return (
									<option key={'job-key-'+index} value={value}>{value}</option>
								)
							})}
						</select>
					</div>
				</div>
				<hr />
				<div className="button">
					<button className="button_reset" type="reset" onClick={reset}>Reset</button>
					<button className="button_submit" onClick={submit}>Submit</button>
				</div>
			</form>

			{showInfo && 
				<div>
					<div className="line">
						<p className="label">Username</p>
						<p>{form.username}</p>
					</div>
					<div className="line">
						<p className="label">Firstname</p>
						<p>{form.firstname}</p>
					</div>
					<div className="line">
						<p className="label">LastName</p>
						<p>{form.lastname}</p>
					</div>
					<div className="line">
						<p className="label">Hobbies</p>
						<p>
							{form.hobby.join(", ")}
						</p>
						
					</div>
					<div className="line">
						<p className="label">Gender</p>
						<p>{form.gender}</p>
					</div>
					<div className="line">
						<p className="label">Job</p>
						<p>{form.job}</p>
					</div>
				</div>
			}
			
		</div>
	);
}

export default UserRegistration;
