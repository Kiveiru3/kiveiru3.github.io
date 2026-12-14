// GitHub Pages 默认从站点域名识别用户名。使用自定义域名时，可以在这里填写。
const githubUsername = '';

const pagesUsername = location.hostname.match(/^([a-z\d-]+)\.github\.io$/i)?.[1];
const username = githubUsername.trim() || pagesUsername || '';

if (/^[a-z\d](?:[a-z\d-]{0,37}[a-z\d])?$/i.test(username)) {
  const github = `https://github.com/${username}`;
  document.querySelector('#profile-link').href = github;
  document.querySelector('#projects-link').href = `${github}?tab=repositories`;
}
