function isJSON(str) {
	return !!str;
}

function isGroupTitleValid(data) {
	function checkTitle(title) {
		if (title === 'registered-users') {
			throw new Error('[[error:invalid-group-title]]');
		}
	}
	if (!data.groupTitle) {
		return;
	}
	let groupTitles = [];
	if (isJSON(data.groupTitle)) {
		groupTitles = JSON.parse(data.groupTitle);
		if (!Array.isArray(groupTitles)) {
			throw new Error('[[error:invalid-group-title]]');
		}
		groupTitles.forEach(title => checkTitle(title));
	} else {
		groupTitles = [data.groupTitle];
		checkTitle(data.groupTitle);
	}
	if (groupTitles.length > 1) {
		data.groupTitle = JSON.stringify(groupTitles[0]);
	}
}


isGroupTitleValid({ groupTitle: '["registered-users", "guests"]' });