import React, { useState, useEffect, useRef } from 'react';
import { CONFIG } from '../config/data';
import './Terminal.css';

const INITIAL_BOOT_TEXT = [
  <div key="boot1">╔══════════════════════════════════════════════════════════════════════╗</div>,
  <div key="boot2">║                         SAJIN TERMINAL v1.0                          ║</div>,
  <div key="boot3">╠══════════════════════════════════════════════════════════════════════╣</div>,
  <div key="boot4">║                                                                      ║</div>,
  <div key="boot5">║  SYSTEM ONLINE                                                       ║</div>,
  <div key="boot6">║                                                                      ║</div>,
  <div key="boot7">║  Welcome to Sajin MK's portfolio terminal.                           ║</div>,
  <div key="boot8">║                                                                      ║</div>,
  <div key="boot9">║  Type 'help' to see available commands.                              ║</div>,
  <div key="boot10">║                                                                      ║</div>,
  <div key="boot11">╚══════════════════════════════════════════════════════════════════════╝</div>,
  <br key="br1" />
];

const Terminal = () => {
  const [input, setInput] = useState('');
  const [outputBuffer, setOutputBuffer] = useState(INITIAL_BOOT_TEXT);
  const [cwd, setCwd] = useState('/home/sajin');
  const [commandHistory, setCommandHistory] = useState([]);
  const [historyIndex, setHistoryIndex] = useState(-1);
  const [vfs, setVfs] = useState({});
  const outputEndRef = useRef(null);

  // Initialize VFS
  useEffect(() => {
    const buildVFS = async () => {
      const initialVfs = {
        '/': { type: 'dir', children: ['home'] },
        '/home': { type: 'dir', children: ['sajin'] },
        '/home/sajin': { type: 'dir', children: ['about', 'projects', 'interests', 'books', 'achievements', 'resume', 'contact', 'github'] },
        '/home/sajin/about': { type: 'dir', children: ['about.txt', 'skills.txt'] },
        '/home/sajin/about/about.txt': { type: 'file', content: CONFIG.personal.about },
        '/home/sajin/about/skills.txt': { type: 'file', content: CONFIG.skills.map(s => `${s.category}:\n  ${s.items.join(', ')}`).join('\n\n') },
        '/home/sajin/projects': { type: 'dir', children: [] },
        '/home/sajin/interests': { type: 'dir', children: ['interests.txt'] },
        '/home/sajin/interests/interests.txt': { type: 'file', content: CONFIG.interests.map(i => `- ${i.title}`).join('\n') },
        '/home/sajin/books': { type: 'dir', children: ['books.txt'] },
        '/home/sajin/books/books.txt': { type: 'file', content: CONFIG.books.map(b => `${b.title} by ${b.author} (${b.status})`).join('\n') },
        '/home/sajin/achievements': { type: 'dir', children: ['achievements.txt'] },
        '/home/sajin/achievements/achievements.txt': { type: 'file', content: CONFIG.achievements.map(a => `${a.year} - ${a.title}\n  ${a.description}`).join('\n\n') },
        '/home/sajin/resume': { type: 'dir', children: ['resume.url'] },
        '/home/sajin/resume/resume.url': { type: 'file', content: `URL: ${window.location.origin}${CONFIG.personal.resumeUrl}\nRun 'resume' to open it in a new tab.` },
        '/home/sajin/contact': { type: 'dir', children: ['contact.txt'] },
        '/home/sajin/contact/contact.txt': { type: 'file', content: `Email: ${CONFIG.personal.email}\nGitHub: ${CONFIG.personal.githubUsername}\nLinkedIn: ${CONFIG.personal.linkedinUsername}` },
        '/home/sajin/github': { type: 'dir', children: ['github.url'] },
        '/home/sajin/github/github.url': { type: 'file', content: `https://github.com/${CONFIG.personal.githubUsername}` }
      };

      try {
        const response = await fetch(`https://api.github.com/users/${CONFIG.personal.githubUsername}/repos?sort=updated&per_page=10`);
        if (response.ok) {
          const data = await response.json();
          const validProjects = data.filter(repo => !repo.fork);
          const projectNames = [];
          validProjects.forEach(p => {
            const safeName = p.name.replace(/\s+/g, '-').toLowerCase();
            projectNames.push(safeName);
            initialVfs[`/home/sajin/projects/${safeName}`] = { type: 'dir', children: ['README.md', 'project.txt', 'github.url'] };
            initialVfs[`/home/sajin/projects/${safeName}/README.md`] = { type: 'file', content: `# ${p.name}\n\n${p.description || "No description."}` };
            initialVfs[`/home/sajin/projects/${safeName}/project.txt`] = { type: 'file', content: `Name: ${p.name}\nLanguage: ${p.language || 'N/A'}\nStars: ${p.stargazers_count}\nForks: ${p.forks_count}` };
            initialVfs[`/home/sajin/projects/${safeName}/github.url`] = { type: 'file', content: p.html_url };
          });
          initialVfs['/home/sajin/projects'].children = projectNames;
        }
      } catch (error) {
        console.error("Failed to fetch projects for VFS", error);
      }
      
      setVfs(initialVfs);
    };

    buildVFS();
  }, []);

  // Auto-scroll to bottom
  useEffect(() => {
    if (outputEndRef.current) {
      outputEndRef.current.scrollIntoView({ behavior: 'smooth' });
    }
  }, [outputBuffer]);

  // Command History Navigation effect
  useEffect(() => {
    if (historyIndex >= 0 && historyIndex < commandHistory.length) {
      setInput(commandHistory[commandHistory.length - 1 - historyIndex]);
    } else if (historyIndex === -1) {
      setInput('');
    }
  }, [historyIndex, commandHistory]);


  const resolvePath = (path, currentPath) => {
    if (!path) return currentPath;
    
    let parts = path.split('/').filter(Boolean);
    let resolvedParts = [];
    
    if (path.startsWith('/')) {
        // Absolute path
    } else if (path.startsWith('~')) {
        resolvedParts = ['home', 'sajin'];
        parts = parts.slice(1);
    } else {
        resolvedParts = currentPath.split('/').filter(Boolean);
    }

    for (let part of parts) {
      if (part === '.') continue;
      if (part === '..') {
        resolvedParts.pop();
      } else {
        resolvedParts.push(part);
      }
    }
    
    return '/' + resolvedParts.join('/');
  };

  const getPrompt = () => {
    const displayCwd = cwd.startsWith('/home/sajin') ? cwd.replace('/home/sajin', '~') : cwd;
    return `sajin@portfolio:${displayCwd}$`;
  };

  const pushOutput = (content, cmd = null) => {
    let newItems = [];
    if (cmd !== null) {
      newItems.push(<div key={`cmd-${Date.now()}-${Math.random()}`}><span className="terminal-prompt">{getPrompt()}</span> {cmd}</div>);
    }
    if (content) {
      if (Array.isArray(content)) {
        newItems.push(...content.map((c, i) => <div key={`out-${Date.now()}-${i}`}>{c}</div>));
      } else {
        newItems.push(<div key={`out-${Date.now()}`}>{content}</div>);
      }
    }
    setOutputBuffer(prev => [...prev, ...newItems]);
  };

  const handleCommand = (cmdStr) => {
    if (!cmdStr.trim()) {
      pushOutput(null, cmdStr);
      return;
    }

    const newHistory = [...commandHistory, cmdStr];
    setCommandHistory(newHistory);
    setHistoryIndex(-1);

    const args = cmdStr.trim().split(/\s+/);
    const command = args[0].toLowerCase();

    // Standard commands
    if (command === 'clear') {
      setOutputBuffer([]);
      return;
    }

    let out = [];

    switch (command) {
      case 'help':
        out = [
          "AVAILABLE COMMANDS:",
          "help     - Show this message",
          "clear    - Clear the terminal screen",
          "pwd      - Print current working directory",
          "ls       - List directory contents",
          "cd       - Change directory",
          "cat      - Concatenate and print files",
          "echo     - Print text to standard output",
          "whoami   - Print current user",
          "date     - Print current date and time",
          "history  - Print command history",
          "projects - Access project database",
          "github   - Open GitHub profile",
          "resume   - Open Resume",
          "about, interests, books, achievements, contact - Navigate to sections",
          "home     - Return to top"
        ];
        pushOutput(out, cmdStr);
        break;
      
      case 'pwd':
        pushOutput(cwd, cmdStr);
        break;

      case 'whoami':
        pushOutput('sajin', cmdStr);
        break;
      
      case 'date':
        pushOutput(new Date().toString(), cmdStr);
        break;
      
      case 'echo':
        pushOutput(args.slice(1).join(' '), cmdStr);
        break;
      
      case 'history':
        out = newHistory.map((c, i) => `  ${i + 1}  ${c}`);
        pushOutput(out, cmdStr);
        break;
      
      case 'ls':
        {
          let targetPath = cwd;
          if (args[1]) {
            targetPath = resolvePath(args[1], cwd);
          }
          if (vfs[targetPath] && vfs[targetPath].type === 'dir') {
            out = vfs[targetPath].children.length > 0 ? vfs[targetPath].children.join('  ') : '';
            pushOutput(out, cmdStr);
          } else if (vfs[targetPath] && vfs[targetPath].type === 'file') {
             pushOutput(targetPath.split('/').pop(), cmdStr);
          } else {
            pushOutput(`ls: ${args[1] || ''}: No such file or directory`, cmdStr);
          }
        }
        break;

      case 'cd':
        {
          let targetPath = args[1];
          if (!targetPath) {
             setCwd('/home/sajin');
             pushOutput(null, cmdStr);
             break;
          }
          let newPath = resolvePath(targetPath, cwd);
          if (newPath === '') newPath = '/';
          
          if (vfs[newPath] && vfs[newPath].type === 'dir') {
             setCwd(newPath);
             pushOutput(null, cmdStr);
          } else if (vfs[newPath] && vfs[newPath].type === 'file') {
             pushOutput(`bash: cd: ${targetPath}: Not a directory`, cmdStr);
          } else {
             pushOutput(`bash: cd: ${targetPath}: No such file or directory`, cmdStr);
          }
        }
        break;
      
      case 'cat':
        {
           if (!args[1]) {
             pushOutput(null, cmdStr); // Usually hangs waiting for input, but here we just ignore
             break;
           }
           let targetPath = resolvePath(args[1], cwd);
           if (vfs[targetPath] && vfs[targetPath].type === 'file') {
              pushOutput(vfs[targetPath].content, cmdStr);
           } else if (vfs[targetPath] && vfs[targetPath].type === 'dir') {
              pushOutput(`cat: ${args[1]}: Is a directory`, cmdStr);
           } else {
              pushOutput(`cat: ${args[1]}: No such file or directory`, cmdStr);
           }
        }
        break;

      case 'github':
        pushOutput("LAUNCHING EXTERNAL LINK: GITHUB...", cmdStr);
        window.open(`https://github.com/${CONFIG.personal.githubUsername}`, '_blank');
        break;
      
      case 'resume':
        pushOutput("ACCESSING RESUME...", cmdStr);
        window.open(CONFIG.personal.resumeUrl, '_blank');
        break;

      case 'projects':
      case 'about':
      case 'interests':
      case 'books':
      case 'contact':
      case 'achievements':
      case 'home':
        pushOutput(`NAVIGATING TO DIRECTORY: ${command.toUpperCase()}...`, cmdStr);
        const element = document.getElementById(command);
        if (element) {
          element.scrollIntoView({ behavior: 'smooth' });
        } else {
           if (command === 'home') {
             window.scrollTo({ top: 0, behavior: 'smooth' });
           }
        }
        break;

      default:
        pushOutput(`bash: ${command}: command not found`, cmdStr);
    }
  };

  const handleTabCompletion = (e) => {
    e.preventDefault();
    const args = input.split(' ');
    const lastWord = args[args.length - 1];
    
    // Auto complete in current directory
    let dirPath = cwd;
    let prefix = lastWord;
    let isPath = false;

    if (lastWord.includes('/')) {
        isPath = true;
        const parts = lastWord.split('/');
        prefix = parts.pop();
        const dirPart = parts.join('/');
        dirPath = resolvePath(dirPart, cwd);
    }

    if (vfs[dirPath] && vfs[dirPath].type === 'dir') {
        const matches = vfs[dirPath].children.filter(c => c.startsWith(prefix));
        if (matches.length === 1) {
            let completion = matches[0].substring(prefix.length);
            if (vfs[dirPath === '/' ? `/${matches[0]}` : `${dirPath}/${matches[0]}`].type === 'dir') {
                completion += '/';
            } else if (!isPath && args.length === 1) {
                // if it's the first word, maybe don't append space if it's a dir, but we did.
                completion += ' ';
            } else {
                completion += ' ';
            }
            setInput(input + completion);
        } else if (matches.length > 1) {
            pushOutput(null, input);
            pushOutput(matches.join('  '));
        }
    }
  };

  const onKeyDown = (e) => {
    if (e.key === 'Enter') {
      handleCommand(input);
      setInput('');
    } else if (e.key === 'ArrowUp') {
      e.preventDefault();
      if (commandHistory.length > 0) {
        setHistoryIndex(prev => Math.min(prev + 1, commandHistory.length - 1));
      }
    } else if (e.key === 'ArrowDown') {
      e.preventDefault();
      if (historyIndex >= 0) {
        setHistoryIndex(prev => prev - 1);
      }
    } else if (e.key === 'Tab') {
      handleTabCompletion(e);
    } else if (e.key === 'l' && e.ctrlKey) {
      e.preventDefault();
      setOutputBuffer([]);
    } else if (e.key === 'c' && e.ctrlKey) {
      e.preventDefault();
      pushOutput(null, input + '^C');
      setInput('');
      setHistoryIndex(-1);
    }
  };

  return (
    <div className="terminal-container" onClick={() => document.getElementById('term-input').focus()}>
      <div className="terminal-output">
        {outputBuffer.map((el, i) => React.isValidElement(el) ? React.cloneElement(el, { key: i }) : <div key={i}>{el}</div>)}
        <div ref={outputEndRef} />
      </div>
      <div className="terminal-input-line">
        <span className="terminal-prompt">{getPrompt()}</span>
        <input 
          id="term-input"
          type="text" 
          className="terminal-input"
          value={input}
          onChange={(e) => setInput(e.target.value)}
          onKeyDown={onKeyDown}
          autoComplete="off"
          spellCheck="false"
          autoFocus
        />
      </div>
    </div>
  );
};

export default Terminal;
