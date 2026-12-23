// API reference, page 4 of 6: people, work emails and phone numbers. Facts:
// the product's docs/openapi.json and DESIGN.md sections 7.3, 7.4 and 11. The
// shapes of the answers are those of the product's integration tests. Names
// and values in the examples are invented.
import { N } from './samples';
import type { GroupDoc } from './types';

export const people: GroupDoc = {
  route: '/api/people/',
  h1: 'People, phone and email finder API',
  lead: 'The email finder API looks up the work email of a person and says whether it was verified. Two more calls find the people to look up, and their phone numbers.',
  covers: 'Find people by job title or description, then look up or check work emails and phone numbers.',
  related: ['/api/', '/api/enrichment/', '/api/errors/', '/security/'],
  sections: [
    {
      id: 'people',
      title: 'People',
      lead: 'Find the people first and choose who to contact. Emails and phone numbers are separate calls, so you only look up the people you chose.',
      text: [
        'People who asked not to be returned are left out of every answer on this page. They count as not found, so an answer never shows who objected.',
        'The service itself never opens LinkedIn. A `linkedinUrl` in an answer comes from a data source and is only text. The two calls under [LinkedIn profiles and posts](#linkedin) are answered by a data provider that reads public pages there.',
      ],
      endpoints: [
        {
          op: 'people_find',
          anchor: 'find-people',
          title: 'Find people',
          tools: ['find_people'],
          text: [
            'Works in two ways. Send `domains` and `titles` to find people with those job titles at companies you know. Or send `describe` to find people who fit a description, wherever they work.',
            'People found by description have a `location` and no `domain`, because the source names no website.',
            'It returns no email addresses. Nothing is stored. Every person in the answer counts against the daily limit for people, and a search by description counts as at least one.',
          ],
          notes: {
            domains: 'The domains of the companies to look in. Send them together with `titles`.',
            titles: 'Job titles to look for, for example "VP Sales" or "Head of Growth".',
            describe: 'In place of `domains` and `titles`. Say who to find and where, for example "Heads of operations at trucking companies in Ohio".',
            count: 'With `domains`, how many people per company, from 1 to 3. The default is 3. With `describe`, how many in all, from 1 to 25. The default is 10.',
            exclude: 'Only with `describe`. Companies, by name or domain, and LinkedIn profiles to leave out, such as those in your CRM.',
          },
          request: { body: { domains: ['fernlight.example', 'quillroute.example'], titles: ['VP Sales', 'Head of Sales'], count: 2 } },
          answer: {
            body: {
              people: [
                {
                  name: 'Mira Jansen',
                  title: 'VP Sales',
                  company: 'Fernlight Freight',
                  domain: 'fernlight.example',
                  linkedinUrl: 'https://www.linkedin.com/in/mira-jansen',
                },
              ],
              nobodyAt: ['quillroute.example'],
              source: `${N} people search`,
              retrievedAt: '2026-12-22T09:30:00.412Z',
            },
          },
          returns: [
            ['people', 'Each has `name`, `title` and `company`. `domain` is there in a search by company, `location` in a search by description, and `linkedinUrl` when it is known.'],
            ['nobodyAt', 'The companies without a match.'],
            ['failed', 'The companies whose lookup broke. These can be tried again.'],
            ['leftOut', 'In a search by description, how many people were left out because of `exclude`.'],
            ['source', 'Where the people come from, to store with each of them.'],
            ['retrievedAt', 'When they were looked up.'],
          ],
        },
      ],
    },
    {
      id: 'contact-details',
      title: 'Emails and phone numbers',
      lead: 'Both calls return one result per person, in the order you sent them. A result has the contact detail, or a `reason` why there is none.',
      text: [
        'Never guess an address from a pattern. Look it up, and keep `verified` with it. Check your CRM for people marked do-not-contact before you look anyone up.',
      ],
      endpoints: [
        {
          op: 'emails_find',
          anchor: 'find-emails',
          title: 'Look up work emails',
          tools: ['find_emails'],
          text: [
            'Takes up to 25 people. An entry with `name` and `domain` looks up the work email of that person. An entry with `email` checks an address you have.',
            'Nothing is stored. Each person counts against the daily limit for emails. A lookup that failed is given back, unless it may have cost us money.',
          ],
          notes: {
            people: 'The people to look up, or the addresses to check.',
            'people[].name': 'First and last name.',
            'people[].domain': 'The domain of their company.',
            'people[].email': 'An address to check, in place of `name` and `domain`.',
          },
          request: {
            body: {
              people: [{ name: 'Mira Jansen', domain: 'fernlight.example' }, { email: 'bo.li@quillroute.example' }, { name: 'Tom Wit', domain: 'harborcargo.example' }],
            },
          },
          answer: {
            body: {
              results: [
                { name: 'Mira Jansen', email: 'mira@fernlight.example', verified: true },
                { email: 'bo.li@quillroute.example', verified: false },
                { name: 'Tom Wit', reason: 'not_found' },
              ],
              source: `${N} email lookup`,
              retrievedAt: '2026-12-22T09:30:00.412Z',
            },
          },
          returns: [
            ['results', 'One entry per person, in the order you sent them.'],
            ['email', 'The work email. `verified` says whether the address passed the check.'],
            ['reason', '`not_found`, or `failed` for a lookup that broke and can be tried again.'],
            ['source', 'Where the addresses come from, to store with each of them.'],
            ['retrievedAt', 'When they were looked up.'],
          ],
        },
        {
          op: 'phones_find',
          anchor: 'find-phones',
          title: 'Look up phone numbers',
          tools: ['find_phones'],
          text: [
            'Takes up to 10 people and returns a phone number for each one that is known. Only numbers in the United States are known.',
            'Every person needs a `linkedinUrl`, as finding people returns it. Nothing is stored. Only a number that is found counts against the daily limit for phone numbers.',
          ],
          notes: {
            people: 'The people to look up.',
            'people[].name': 'First and last name.',
            'people[].domain': 'The domain of their company.',
            'people[].linkedinUrl': 'The link to their LinkedIn profile, as finding people returned it.',
          },
          request: {
            body: { people: [{ name: 'Mira Jansen', domain: 'fernlight.example', linkedinUrl: 'https://www.linkedin.com/in/mira-jansen' }] },
          },
          answer: {
            body: {
              results: [{ name: 'Mira Jansen', phone: '+14155550123', lineType: 'mobile' }],
              source: `${N} phone lookup`,
              retrievedAt: '2026-12-22T09:30:00.412Z',
            },
          },
          returns: [
            ['results', 'One entry per person, in the order you sent them.'],
            ['phone', 'The number in the international form, such as `+14155550123`. `lineType` says what kind of line it is.'],
            ['reason', '`not_found`, or `failed` for a lookup that broke and can be tried again.'],
            ['source', 'Where the numbers come from, to store with each of them.'],
            ['retrievedAt', 'When they were looked up.'],
          ],
        },
        {
          op: 'contacts_enrich',
          anchor: 'enrich-contact',
          title: 'Look up contact details by LinkedIn link or email',
          tools: ['enrich_contact'],
          text: [
            'Takes up to 10 people. An entry with `linkedinUrl` and `name` looks up the work email, the mobile number, or both. An entry with `email` looks up the mobile number that goes with an address you have.',
            'A link needs the name with it, so that people who asked not to be returned can be recognized before anything is looked up.',
            'Nothing is stored. Only an address or a number that is found counts against the daily limits for emails and phone numbers. A phone number costs about six times an email.',
          ],
          notes: {
            people: 'The people to look up.',
            'people[].linkedinUrl': 'The link to their LinkedIn profile, as finding people returned it. Send `name` with it.',
            'people[].name': 'First and last name. Required with `linkedinUrl`.',
            'people[].domain': 'The domain of their company, when you know it.',
            'people[].email': 'In place of `linkedinUrl` and `name`: an address to find the mobile number for.',
            want: 'What to look up: `email`, `phone`, or both. The default is `email`.',
          },
          request: {
            body: { people: [{ name: 'Mira Jansen', linkedinUrl: 'https://www.linkedin.com/in/mira-jansen' }, { name: 'Tom Wit', linkedinUrl: 'https://www.linkedin.com/in/tom-wit' }], want: ['email', 'phone'] },
          },
          answer: {
            body: {
              results: [
                { name: 'Mira Jansen', linkedinUrl: 'https://www.linkedin.com/in/mira-jansen', emails: ['mira@fernlight.example'], phones: ['+14155550123'] },
                { name: 'Tom Wit', linkedinUrl: 'https://www.linkedin.com/in/tom-wit', reason: 'not_found' },
              ],
              source: `${N} contact lookup`,
              retrievedAt: '2026-12-22T09:30:00.412Z',
            },
          },
          returns: [
            ['results', 'One entry per person, in the order you sent them.'],
            ['emails', 'The verified work emails that were found.'],
            ['phones', 'The numbers in the international form, such as `+14155550123`.'],
            ['reason', '`not_found`, or `failed` for a lookup that broke and can be tried again.'],
            ['source', 'Where the details come from, to store with each of them.'],
            ['retrievedAt', 'When they were looked up.'],
          ],
        },
      ],
    },
    {
      id: 'linkedin',
      title: 'LinkedIn profiles and posts',
      lead: 'Read what a person says about their work, and what a person or a company posted lately.',
      text: [
        `${N} does not open LinkedIn itself and never signs in there. A data provider reads the public pages and returns the text.`,
        'A person who asked not to be returned counts as not found, and posts they wrote are left out.',
      ],
      endpoints: [
        {
          op: 'linkedin_profile',
          anchor: 'read-linkedin-profile',
          title: 'Read the LinkedIn profile of a person',
          tools: ['read_linkedin_profile'],
          text: [
            'Takes the link to a profile and returns the public part of it: the headline, the text about the person, the jobs and the skills.',
            'It returns no email address and no phone number. Nothing is stored. A request counts as one against the daily limit for people.',
          ],
          notes: { linkedinUrl: 'The link to the profile, as finding people returned it.' },
          request: { body: { linkedinUrl: 'https://www.linkedin.com/in/mira-jansen' } },
          answer: {
            body: {
              found: true,
              person: {
                name: 'Mira Jansen',
                headline: 'VP Sales at Fernlight Freight',
                location: 'Rotterdam, Netherlands',
                company: 'Fernlight Freight',
                jobs: [{ title: 'VP Sales', company: 'Fernlight Freight', from: '2023-04' }],
                skills: ['Enterprise sales', 'Logistics'],
                followers: 2310,
                linkedinUrl: 'https://www.linkedin.com/in/mira-jansen',
              },
              source: 'LinkedIn, read by a data provider',
              retrievedAt: '2026-12-22T09:30:00.412Z',
            },
          },
          returns: [
            ['found', '`false` when there is no such profile, or when the person asked not to be returned.'],
            ['person', 'What the profile says: `name`, `headline`, `about`, `location`, `company`, `jobs`, `skills` and `followers`, each when it is known.'],
            ['source', 'Where the text comes from.'],
            ['retrievedAt', 'When the profile was read.'],
          ],
        },
        {
          op: 'linkedin_posts',
          anchor: 'read-linkedin-posts',
          title: 'Read recent LinkedIn posts',
          tools: ['read_linkedin_posts'],
          text: [
            'Takes the link to the page of a company or to the profile of a person, and returns up to 20 of the latest posts with their text and how many people reacted.',
            'The posts of a company come at once. Those of a person can take a while. When it is not ready in time, the answer is `{"status": "running", "jobId": "..."}`. Send that `jobId` on its own half a minute later. Collecting the result costs nothing and works for a week.',
            'Nothing is stored. A request counts as one against the daily limit for company lookups, or for people when the link is of a person.',
          ],
          notes: {
            linkedinUrl: 'The link to the page of a company, or to the profile of a person. Leave it out when you send `jobId`.',
            limit: 'How many posts to return.',
            jobId: 'The `jobId` of an answer that said `running`, in place of the rest.',
          },
          request: { body: { linkedinUrl: 'https://www.linkedin.com/company/fernlight-freight', limit: 1 } },
          answer: {
            body: {
              status: 'done',
              posts: [
                {
                  url: 'https://www.linkedin.com/posts/fernlight-freight_dock-planning-activity-7270000000000000000',
                  text: 'We opened our second office, in Antwerp.',
                  postedAt: '2026-12-15T08:00:00.000Z',
                  author: 'Fernlight Freight',
                  reactions: 64,
                  comments: 7,
                  reposts: 3,
                },
              ],
              source: 'LinkedIn, read by a data provider',
              retrievedAt: '2026-12-22T09:30:00.412Z',
            },
          },
          returns: [
            ['status', '`done` with the posts, or `running` with a `jobId` and a `message` that says when to call again.'],
            ['posts', 'Each has what is known of `url`, `text`, `postedAt`, `author`, `reactions`, `comments` and `reposts`.'],
            ['source', 'Where the posts come from.'],
            ['retrievedAt', 'When they were read.'],
          ],
        },
      ],
    },
  ],
};
