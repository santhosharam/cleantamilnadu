// What each editable sheet contains. [field, label, type, required, options]
export const TABLES = {
  Speakers: {
    label: 'Speakers', one: 'speaker', many: 'speakers', cols: ['name', 'category', 'organisation'],
    fields: [['name', 'Name', 'text', 1], ['designation', 'Designation', 'text'], ['organisation', 'Organisation', 'text'],
      ['category', 'Category', 'select', 0, ['Chief Guest', 'Guest of Honour', 'Keynote', 'Special Address', 'Panelist', 'Moderator', 'Fireside', 'Roundtable', 'Workshop Lead', 'Jury', 'Speaker']],
      ['bio', 'Short bio', 'textarea'], ['photo', 'Photo', 'image'], ['linkedin', 'Profile link', 'text'],
      ['featured', 'Feature on the home page', 'bool'], ['order', 'Order', 'number'], ['visible', 'Show on website', 'bool']],
  },
  Agenda: {
    label: 'Agenda', one: 'session', many: 'sessions', cols: ['day', 'start', 'hall', 'title'],
    fields: [['day', 'Day', 'select', 1, ['1', '2']], ['start', 'Start (blank = time to be announced)', 'time'], ['end', 'End', 'time'],
      ['hall', 'Hall', 'select', 1, ['Summit Hall', 'Workshop Hall', 'Competition Hall', 'MUN Hall', 'Green Expo Hall', 'Roundtable Room', 'All halls']],
      ['type', 'Format', 'select', 0, ['Keynote', 'Panel', 'Fireside', 'Talk', 'Session', 'Workshop', 'Competition', 'MUN', 'Showcase', 'Roundtable', 'Ceremony', 'Cultural', 'Screening', 'Registration', 'Briefing', 'Break']],
      ['title', 'Title', 'text', 1], ['description', 'Description', 'textarea'], ['speakers', 'Speakers', 'speakers'], ['moderator', 'Moderator', 'text'],
      ['order', 'Order', 'number'], ['visible', 'Show on website', 'bool']],
  },
  Partners: {
    label: 'Partners', one: 'partner', many: 'partners', cols: ['name', 'tier'],
    fields: [['name', 'Name', 'text', 1], ['tier', 'Tier', 'select', 0, ['Host', 'Mission', 'Campaign', 'Knowledge Partner', 'Institutional Partner', 'CSR Partner', 'Ecosystem Partner', 'Technology Partner', 'Media Partner', 'Supported by']],
      ['logo', 'Logo', 'image'], ['url', 'Website', 'text'], ['order', 'Order', 'number'], ['visible', 'Show on website', 'bool']],
  },
  Announcements: {
    label: 'Announcements', one: 'announcement', many: 'announcements', cols: ['date', 'title'],
    fields: [['date', 'Date', 'date'], ['title', 'Title', 'text', 1], ['body', 'Text', 'textarea'], ['link', 'Link (https://… or a page like /agenda)', 'text'],
      ['pinned', 'Pin to top', 'bool'], ['visible', 'Show on website', 'bool']],
  },
}

// Changing a registration's status emails the person automatically.
export const STATUSES = ['Confirmed', 'Registered', 'Selected', 'Allotted', 'Shortlisted', 'Not selected', 'Waitlisted', 'Cancelled']
export const HIDDEN_REG_COLS = ['email_sent', 'notes', 'declaration']
