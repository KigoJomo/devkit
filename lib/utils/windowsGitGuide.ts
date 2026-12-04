export const windowsGitGuide = `
### Your first Git push on Windows

Go from a folder on your computer to changes saved on GitHub. Follow the steps in order; keep the other tabs for quick reference later.

**Git** keeps project history on your computer. **GitHub** hosts an online copy you can share. Saving a file, committing it and pushing it are three separate steps.

All commands here run in **PowerShell**, without administrator access. Copy one block at a time. Replace example names, email addresses and uppercase placeholders with your own details.

#### 1. Install Git once

Download [Git for Windows](https://gitforwindows.org/) and run the installer. Keep **Git from the command line and also from 3rd-party software** selected, and keep **Git Credential Manager** enabled. Choose an editor you know if asked; the other defaults are fine for this walkthrough.

Close and reopen PowerShell, then run:

\`\`\`powershell
git --version
\`\`\`

**Check:** you should see a version number. If Git is not recognized, reopen the terminal first, then check the installer's command-line option if needed.

#### 2. Tell Git who is making changes

These details label your commits; they do not sign you in. Use an email verified on GitHub, or copy your private noreply address from [GitHub email settings](https://github.com/settings/emails).

\`\`\`powershell
git config --global user.name "Your Name"
git config --global user.email "you@example.com"
git config --global init.defaultBranch main
\`\`\`

**--global** applies these defaults to projects for your Windows user. On a shared computer, use your own Windows account. Check what you saved:

\`\`\`powershell
git config --global --get user.name
git config --global --get user.email
\`\`\`

#### 3. Choose how to start

A **repository**, or repo, is a project with Git history. Choose **A or B**, not both for the same project.

##### A. The project is already on GitHub

Open the repository on GitHub, select **Code → HTTPS**, and copy the URL. For practice, you can create your own repository with a README first. Choose its visibility deliberately: pushed content in a public repository is public.

Move to a parent folder where you want your projects. This example creates a Projects folder inside your Windows home folder:

\`\`\`powershell
New-Item -ItemType Directory -Force -Path "$HOME\\Projects"
Set-Location "$HOME\\Projects"
git clone https://github.com/YOUR-USERNAME/YOUR-REPOSITORY.git
Set-Location "YOUR-REPOSITORY"
git status
\`\`\`

**Clone** downloads the project into a new folder and remembers the GitHub URL as **origin**. Do not initialize Git or add origin again after cloning.

**Check:** status shows your branch and a clean working tree. Continue to step 4.

##### B. You already have a project folder on your computer

Enter the actual folder, with its path in quotes:

\`\`\`powershell
Set-Location "C:\\path\\to\\your-project"
git status
\`\`\`

If Git reports **not a git repository**, start tracking it:

\`\`\`powershell
git init -b main
\`\`\`

If status already works, skip initialization and inspect the existing remote with **git remote -v** before adding anything.

Create a repository on GitHub. For this route leave it **empty**: do not add a README, licence or .gitignore there, because your files are already local. Choose public or private deliberately, then copy its HTTPS URL:

\`\`\`powershell
git remote add origin https://github.com/YOUR-USERNAME/YOUR-REPOSITORY.git
git remote -v
\`\`\`

**Check:** origin points to your intended repository. Connecting it does not upload files yet.

#### 4. Make a small change and review it

Create or edit **README.md** in your editor, add a sentence about the project, and save it. Keep that exact filename for the examples below.

For a team project, start a separate branch before editing so your work can be reviewed:

\`\`\`powershell
git switch -c update-readme
\`\`\`

A **branch** is a separate line of work. Your own practice repository can stay on its existing branch.

\`\`\`powershell
git status
git diff
\`\`\`

**Status** lists changed and new files. **Diff** shows edits to tracked files. A brand-new file appears as **untracked** instead; open it in your editor to review it.

Before adding an existing project, create a **.gitignore** file for local-only files such as .env, dependency folders and build output. Keep passwords, private keys and customer data out of commits. Ignoring a file does not remove it if it is already tracked.

#### 5. Stage and commit

**Stage** means choose changes for your next saved checkpoint. Name the specific file rather than adding everything:

\`\`\`powershell
git add README.md
git diff --staged
git commit -m "Explain what the project does"
\`\`\`

Review the staged diff before committing. A **commit** saves a checkpoint locally with a short message explaining the change. It has not reached GitHub yet.

**Check:** after committing, status should no longer list that file as uncommitted. Other files you did not stage can still show as changed.

#### 6. Push and sign in

\`\`\`powershell
git push -u origin HEAD
\`\`\`

**origin** is the connected repository. **HEAD** means your current branch, even if it is not named main. **-u** remembers where this branch should push next time.

If sign-in is required, Git Credential Manager opens a browser. Sign in with the GitHub account that can push to this repository and complete any two-factor check. Public repositories can often be cloned without signing in, so the prompt may first appear when pushing. GitHub account passwords are not accepted for Git over HTTPS; use the browser sign-in.

**Check:** refresh GitHub, select the branch you pushed, and look for your commit message and updated file. A clean working tree alone does not prove you pushed successfully.

For a team project, open a **pull request** on GitHub to ask for review and merge into the shared branch. Pushing does not merge your branch automatically. If branch protection blocks a direct push, push your work on a separate branch and open a pull request instead.

#### 7. The next time you work

Return to the same project folder. Before editing, check that your work is committed, then bring in changes from the tracked branch:

\`\`\`powershell
git status
git pull --ff-only
\`\`\`

**--ff-only** updates the branch only when Git can do so without creating a merge. A clone, or your first push with -u, sets the tracked branch. Commit uncommitted edits before pulling. If Git says the histories have diverged, stop and compare them with a teammate rather than forcing a push.

Then edit and save your files, and repeat:

\`\`\`powershell
git diff
git add README.md
git diff --staged
git commit -m "Clarify the setup instructions"
git push
\`\`\`

Use the names of the files you actually edited. The everyday loop is **edit → review → stage → commit → push**.

#### When something goes wrong

- **Not a git repository:** check your location with Get-Location, then enter the actual project folder with Set-Location. Do not initialize another repo just to silence the error.
- **Author identity unknown:** complete step 2, then retry the commit.
- **Nothing to commit:** save the file and check status. You may be in the wrong folder or have already committed it. You may still need to push an existing commit.
- **Remote origin already exists:** inspect git remote -v. Keep the correct remote. If it is wrong, confirm the intended URL before using git remote set-url origin YOUR-HTTPS-URL.
- **Repository not found / permission denied:** check the URL, signed-in account and repository permissions. Being able to view a public repo does not grant push access.
- **Push rejected / non-fast-forward:** someone may have pushed first, or the online repository was not empty. With a clean working tree, try git pull --ff-only. If that also refuses, ask for help comparing histories. Do not bypass the rejection with --force.
- **CONFLICT:** Git needs you to choose how overlapping edits fit together. Get help if unsure; do not delete files or reset your work to hide the message.
- **No browser sign-in:** check you installed current Git for Windows with Git Credential Manager. [GitHub's credential guide](https://docs.github.com/en/get-started/git-basics/caching-your-github-credentials-in-git) explains supported sign-in options. SSH is optional for this HTTPS walkthrough.

#### Keep learning

- [Git's first-time setup guide](https://git-scm.com/book/en/v2/Getting-Started-First-Time-Git-Setup)
- [GitHub: set up Git](https://docs.github.com/en/get-started/git-basics/set-up-git)
- [GitHub: push commits](https://docs.github.com/en/get-started/using-git/pushing-commits-to-a-remote-repository)
`;
